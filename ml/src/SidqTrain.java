import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
import weka.classifiers.Classifier;
import weka.classifiers.Evaluation;
import weka.classifiers.lazy.IBk;
import weka.classifiers.meta.FilteredClassifier;
import weka.classifiers.trees.RandomForest;
import weka.core.*;
import weka.core.tokenizers.NGramTokenizer;
import weka.filters.unsupervised.attribute.StringToWordVector;

/**
 * Trains Random Forest and k-Nearest-Neighbour (IBk) message classifiers with Weka.
 * Usage: java -cp weka.jar;out SidqTrain data.csv model_dir
 * Data: one message per line, "label,text" (comma) or "label<TAB>text" (UCI SMS Spam format).
 */
public class SidqTrain {
    static final Set<String> LEGIT = new HashSet<>(Arrays.asList("ham", "legit", "legitimate", "0", "benign", "safe"));
    static final Set<String> SCAM = new HashSet<>(Arrays.asList("spam", "scam", "smishing", "phishing", "fraud", "1", "malicious"));

    public static void main(String[] args) throws Exception {
        if (args.length < 2) { System.err.println("Usage: SidqTrain <data.csv> <model_dir>"); System.exit(1); }
        Path outDir = Paths.get(args[1]); Files.createDirectories(outDir);

        ArrayList<Attribute> atts = new ArrayList<>();
        atts.add(new Attribute("text", (List<String>) null));
        atts.add(new Attribute("class", Arrays.asList("legit", "scam")));
        Instances data = new Instances("sidq", atts, 0);
        data.setClassIndex(1);

        int skipped = 0, nLegit = 0, nScam = 0;
        try (BufferedReader br = Files.newBufferedReader(Paths.get(args[0]), StandardCharsets.UTF_8)) {
            String line;
            while ((line = br.readLine()) != null) {
                if (line.startsWith("\uFEFF")) line = line.substring(1);
                if (line.trim().isEmpty()) continue;
                int t = line.indexOf('\t'), c = line.indexOf(',');
                int cut = (t >= 0 && (c < 0 || t < c)) ? t : c;
                if (cut < 0) { skipped++; continue; }
                String lab = line.substring(0, cut).trim().toLowerCase(Locale.ROOT).replace("\"", "");
                String text = line.substring(cut + 1).trim();
                if (text.length() > 1 && text.startsWith("\"") && text.endsWith("\"")) text = text.substring(1, text.length() - 1).replace("\"\"", "\"");
                boolean scam;
                if (SCAM.contains(lab)) scam = true; else if (LEGIT.contains(lab)) scam = false; else { skipped++; continue; }
                DenseInstance inst = new DenseInstance(2);
                inst.setDataset(data);
                inst.setValue(data.attribute(0), Clean.clean(text));
                inst.setValue(data.attribute(1), scam ? "scam" : "legit");
                data.add(inst);
                if (scam) nScam++; else nLegit++;
            }
        }
        System.out.println("Loaded " + data.numInstances() + " messages (legit " + nLegit + ", scam " + nScam + "), skipped " + skipped);
        if (nScam < 2 || nLegit < 2) { System.err.println("Need examples of both classes."); System.exit(1); }
        if (data.numInstances() < 500)
            System.out.println("WARNING: fewer than 500 messages. Metrics will be unreliable and the model will not generalise. Use a real dataset.");

        int scamIdx = data.classAttribute().indexOfValue("scam");
        Map<String, Classifier> models = new LinkedHashMap<>();
        RandomForest rf = new RandomForest(); rf.setNumIterations(200); rf.setSeed(1);
        IBk knn = new IBk(5); knn.setDistanceWeighting(new SelectedTag(IBk.WEIGHT_INVERSE, IBk.TAGS_WEIGHTING));
        models.put("rf", rf); models.put("knn", knn);

        StringBuilder json = new StringBuilder("{\"n\":" + data.numInstances() + ",\"scam\":" + nScam + ",\"legit\":" + nLegit);
        int folds = Math.max(2, Math.min(10, Math.min(nScam, nLegit)));
        for (Map.Entry<String, Classifier> e : models.entrySet()) {
            FilteredClassifier fc = new FilteredClassifier();
            fc.setFilter(newFilter());
            fc.setClassifier(e.getValue());
            Evaluation ev = new Evaluation(data);
            ev.crossValidateModel(fc, data, folds, new Random(1));
            System.out.println("\n=== " + e.getKey().toUpperCase() + " (" + folds + "-fold cross-validation) ===");
            System.out.printf(Locale.ROOT, "Accuracy %.2f%%  Precision(scam) %.3f  Recall(scam) %.3f  F1(scam) %.3f  AUC %.3f%n",
                    ev.pctCorrect(), ev.precision(scamIdx), ev.recall(scamIdx), ev.fMeasure(scamIdx), ev.areaUnderROC(scamIdx));
            System.out.println(ev.toMatrixString("Confusion matrix (rows = actual, columns = predicted: legit, scam)"));
            json.append(String.format(Locale.ROOT, ",\"%s\":{\"accuracy\":%.4f,\"precision\":%.4f,\"recall\":%.4f,\"f1\":%.4f,\"auc\":%.4f,\"folds\":%d}",
                    e.getKey(), ev.pctCorrect() / 100.0, nz(ev.precision(scamIdx)), nz(ev.recall(scamIdx)), nz(ev.fMeasure(scamIdx)), nz(ev.areaUnderROC(scamIdx)), folds));
            fc.buildClassifier(data); // final model trained on all data
            SerializationHelper.write(outDir.resolve(e.getKey() + ".model").toString(), fc);
        }
        json.append("}");
        SerializationHelper.write(outDir.resolve("header.model").toString(), new Instances(data, 0));
        Files.write(outDir.resolve("metrics.json"), json.toString().getBytes(StandardCharsets.UTF_8));
        System.out.println("\nSaved models and metrics.json to " + outDir.toAbsolutePath());
    }

    static double nz(double v) { return Double.isNaN(v) || Double.isInfinite(v) ? 0 : v; }

    static StringToWordVector newFilter() {
        StringToWordVector f = new StringToWordVector(1500);
        NGramTokenizer tok = new NGramTokenizer();
        tok.setNGramMinSize(1); tok.setNGramMaxSize(2);
        tok.setDelimiters(" \r\n\t.,;:'\"()?!/[]{}<>|\\=+*&^%$#@~`");
        f.setTokenizer(tok);
        f.setLowerCaseTokens(true);
        f.setOutputWordCounts(true);
        f.setTFTransform(true);
        f.setIDFTransform(true);
        f.setMinTermFreq(2);
        f.setNormalizeDocLength(new SelectedTag(StringToWordVector.FILTER_NORMALIZE_ALL, StringToWordVector.TAGS_FILTER));
        return f;
    }
}
