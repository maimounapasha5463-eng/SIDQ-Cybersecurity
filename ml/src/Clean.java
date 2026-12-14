import java.util.Locale;
import java.util.regex.*;

/** Text normalisation shared by training and prediction (must stay identical in both). */
public class Clean {
    static final Pattern URL = Pattern.compile("(?i)(?:https?://|www\\.)[^\\s]+");

    public static String clean(String s) {
        if (s == null) return "";
        s = s.toLowerCase(Locale.ROOT);
        // light Arabic normalisation: remove diacritics/tatweel, unify alef and ya forms
        s = s.replaceAll("[\\u064B-\\u065F\\u0640]", "")
             .replaceAll("[\\u0622\\u0623\\u0625]", "\u0627")
             .replace('\u0649', '\u064A');
        // replace each URL by generic tokens that keep scam-relevant traits
        Matcher m = URL.matcher(s);
        StringBuffer sb = new StringBuffer();
        while (m.find()) {
            String host = m.group().replaceFirst("(?i)^(https?://)?(www\\.)?", "").split("[/?#:]")[0];
            String[] p = host.split("\\.");
            String tld = p.length > 1 ? p[p.length - 1].replaceAll("[^a-z0-9]", "") : "none";
            int hy = host.length() - host.replace("-", "").length();
            String rep = " urltoken tld" + tld + (hy >= 2 ? " manyhyphens" : "") + (host.matches(".*\\d.*") ? " hostdigits" : "") + " ";
            m.appendReplacement(sb, Matcher.quoteReplacement(rep));
        }
        m.appendTail(sb);
        s = sb.toString();
        s = s.replaceAll("\\d{6,}", " longnum ").replaceAll("\\d+(?:[.,]\\d+)*", " num ");
        return s.replaceAll("\\s+", " ").trim();
    }
}
