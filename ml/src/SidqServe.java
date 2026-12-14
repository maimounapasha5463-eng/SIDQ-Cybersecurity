import java.io.*;
import java.nio.charset.StandardCharsets;
import java.util.*;
import weka.classifiers.Classifier;
import weka.core.*;

/**
 * Long-running predictor used by the Node server.
 * stdin : one line per request = Base64(UTF-8 message text)
 * stdout: "READY" once after loading, then per request "RF=0.1234;KNN=0.5678" (scam probabilities) or "ERR".
 */
public class SidqServe {
    public static void main(String[] a) throws Exception {
        String dir = a[0];
        Instances hdr = (Instances) SerializationHelper.read(dir + "/header.model");
        Classifier rf = (Classifier) SerializationHelper.read(dir + "/rf.model");
        Classifier knn = (Classifier) SerializationHelper.read(dir + "/knn.model");
        int scam = hdr.classAttribute().indexOfValue("scam");
        PrintStream out = new PrintStream(System.out, true, "UTF-8");
        out.println("READY");
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in, StandardCharsets.UTF_8));
        String line;
        while ((line = in.readLine()) != null) {
            try {
                String text = new String(Base64.getDecoder().decode(line.trim()), StandardCharsets.UTF_8);
                Instances batch = new Instances(hdr, 0);
                DenseInstance inst = new DenseInstance(2);
                inst.setDataset(batch);
                inst.setValue(batch.attribute(0), Clean.clean(text));
                inst.setMissing(1);
                batch.add(inst);
                double p1 = rf.distributionForInstance(batch.firstInstance())[scam];
                double p2 = knn.distributionForInstance(batch.firstInstance())[scam];
                out.println(String.format(Locale.ROOT, "RF=%.4f;KNN=%.4f", p1, p2));
            } catch (Exception e) {
                out.println("ERR");
            }
        }
    }
}
