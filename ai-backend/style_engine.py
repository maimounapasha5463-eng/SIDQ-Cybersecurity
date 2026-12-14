"""SIDQ Style Guard: explainable, per-contact *screening*, not identity authentication.

This intentionally keeps scam-content warnings separate from writing-style evidence.
Every baseline comes from consented messages supplied for this session. No saved
model or chat database is created by this module.
"""
import re
from collections import Counter
from statistics import median, mean

MIN_MESSAGES = 12
MAX_MESSAGES = 100
MAX_MESSAGE = 1500
VERSION = 2

SLANG = {"bro", "bruh", "u", "ur", "lol", "lmao", "omg", "idk", "btw", "rn", "pls", "plz", "wbu", "wyd", "fr", "thx", "ty", "haha", "hahaha", "yalla", "wallah", "brooo", "ik", "k", "okie", "okkk", "gonna", "wanna"}
STOP = {"the", "and", "you", "your", "for", "that", "this", "with", "are", "have", "was", "from", "will", "they", "but", "its", "what", "when", "then", "just", "not", "can", "now", "how", "our", "get", "got", "who", "why", "did", "there", "here", "some", "about", "she", "him", "her", "all"}
URGENCY = re.compile(r"\b(urgent|immediately|asap|emergency|help me|in trouble|hurry|quickly|عاجل|فورا|الآن)\b", re.I)
MONEY = re.compile(r"\b(transfer|send money|pay|payment|aed|dirham|money|bank|crypto|bitcoin|حوالة|حول|درهم|فلوس|ادفع)\b", re.I)
SECRECY = re.compile(r"\b(don.?t call|do not call|no calls|keep.*secret|don.?t tell|do not tell|لا تتصل|لا تخبر)\b", re.I)
CREDENTIAL = re.compile(r"\b(otp|password|pin|verification code|cvv|كلمة المرور|رمز التحقق)\b", re.I)
EMOJI = re.compile(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]")
TOKEN = re.compile(r"[^\W_]+(?:['’][^\W_]+)?", re.UNICODE)
STRETCH = re.compile(r"(.)\1{2,}", re.UNICODE | re.I)
URL = re.compile(r"https?://\S+|www\.\S+", re.I)


def _words(message):
    return [w.lower() for w in TOKEN.findall(message)]


def features(message):
    words = _words(message)
    letters = [c for c in message if c.isalpha()]
    return {
        "chars": len(message), "words": len(words),
        "avg_word_chars": sum(map(len, words)) / max(1, len(words)),
        "emoji": bool(EMOJI.search(message)),
        "slang": bool(set(words) & SLANG),
        "stretched": bool(STRETCH.search(message)),
        "question": "?" in message or "؟" in message,
        "exclamation": "!" in message,
        "ellipsis": "..." in message or "…" in message,
        "period_end": message.rstrip().endswith("."),
        "lowercase_start": bool(letters) and letters[0].islower(),
        "caps_fraction": sum(c.isupper() for c in letters) / max(1, len(letters)),
    }


def _quantile(values, q):
    v = sorted(values)
    pos = q * (len(v) - 1)
    low, high = int(pos), min(len(v) - 1, int(pos) + 1)
    return v[low] + (v[high] - v[low]) * (pos - low)


def _num(v, decimals=2):
    return round(float(v), decimals)


def build_profile(messages):
    if not isinstance(messages, list):
        raise ValueError("messages_must_be_list")
    msgs = [m.strip() for m in messages if isinstance(m, str) and m.strip() and len(m.strip()) <= MAX_MESSAGE]
    if len(msgs) < MIN_MESSAGES:
        raise ValueError("at_least_12_messages_required")
    msgs = msgs[-MAX_MESSAGES:]
    all_features = [features(m) for m in msgs]
    words = Counter(w for m in msgs for w in _words(m) if len(w) >= 2 and w not in STOP and not w.isdigit())
    phrases = Counter(a + " " + b for m in msgs for a, b in zip(_words(m), _words(m)[1:]))
    char_lens = [f["chars"] for f in all_features]
    word_lens = [f["words"] for f in all_features]
    rates = {k + "_rate": _num(mean(f[k] for f in all_features), 3) for k in (
        "emoji", "slang", "stretched", "question", "exclamation", "ellipsis", "period_end", "lowercase_start")}
    return {
        "version": VERSION,
        "sample_count": len(msgs),
        "avg_chars": _num(mean(char_lens), 1),
        "median_chars": _num(median(char_lens), 1),
        "char_p10": _num(_quantile(char_lens, .10), 1),
        "char_p90": _num(_quantile(char_lens, .90), 1),
        "word_p90": _num(_quantile(word_lens, .90), 1),
        "median_words": _num(median(word_lens), 1),
        "avg_word_chars": _num(mean(f["avg_word_chars"] for f in all_features)),
        "caps_fraction": _num(mean(f["caps_fraction"] for f in all_features), 3),
        "top_words": [w for w, n in words.most_common(20) if n >= 2],
        "top_phrases": [w for w, n in phrases.most_common(10) if n >= 2],
        **rates,
        "notice": "Experimental per-contact writing baseline. Not a verified identity model."
    }


def _numeric(v, lower=0, upper=3000):
    return type(v) in (int, float) and lower <= v <= upper


def validate_profile(p):
    if not isinstance(p, dict) or p.get("version") != VERSION:
        raise ValueError("invalid_or_outdated_profile_rebuild_required")
    if not _numeric(p.get("sample_count"), MIN_MESSAGES, MAX_MESSAGES):
        raise ValueError("invalid_profile")
    for k in ("median_chars", "char_p10", "char_p90", "median_words", "word_p90", "avg_word_chars", "caps_fraction"):
        if not _numeric(p.get(k)):
            raise ValueError("invalid_profile")
    for k in ("emoji", "slang", "stretched", "question", "exclamation", "ellipsis", "period_end", "lowercase_start"):
        if not _numeric(p.get(k + "_rate"), 0, 1):
            raise ValueError("invalid_profile")
    if not isinstance(p.get("top_words"), list) or len(p["top_words"]) > 30:
        raise ValueError("invalid_profile")
    if not all(isinstance(w, str) and len(w) <= 48 for w in p["top_words"]):
        raise ValueError("invalid_profile")
    return p


def compare(profile, incoming):
    p = validate_profile(profile)
    if not isinstance(incoming, str) or not incoming.strip() or len(incoming) > 2000:
        raise ValueError("invalid_message")
    incoming = incoming.strip()
    f = features(incoming)
    findings = []
    score = 0

    # Single-message authorship inference is weak; do not report a false 0/100.
    enough = f["words"] >= 6 and f["chars"] >= 30

    def add(weight, reason):
        nonlocal score
        if weight > 0:
            score += weight
            findings.append(reason)

    if enough:
        # A long or short message is compared with *this person's* range,
        # not against an arbitrary universal message length.
        p90, med = max(8, p["char_p90"]), max(5, p["median_chars"])
        if f["chars"] > max(p90 * 1.35, med * 2.25, 48):
            ratio = f["chars"] / max(med, 1)
            add(min(30, 12 + round(6 * max(0, ratio - 2))),
                "Message length is unusually high compared with this contact's past messages.")
        elif f["chars"] < p["char_p10"] * .55 and med > 70:
            add(10, "Message length is unusually low compared with this contact's past messages.")

        # Apply only for *strongly established* individual habits. Missing
        # a single emoji or slang word is not automatically impersonation.
        habits = (
            ("emoji", "The contact usually includes emoji, but this message has none."),
            ("slang", "The contact usually uses casual abbreviations, but this message does not."),
            ("stretched", "The contact often stretches words, but this message does not."),
            ("lowercase_start", "The contact usually starts in lowercase, unlike this message."),
        )
        for field, reason in habits:
            rate = p[field + "_rate"]
            if rate >= .72 and not f[field]:
                add(round((rate - .5) * 27), reason)
        if p["period_end_rate"] <= .08 and f["period_end"] and f["words"] >= 8:
            add(7, "A full-stop ending is uncommon for this contact.")
        if p["ellipsis_rate"] >= .55 and not f["ellipsis"] and f["words"] >= 9:
            add(6, "The contact often uses ellipses, which are absent here.")
        if p["exclamation_rate"] <= .05 and f["exclamation"]:
            add(7, "Exclamation punctuation is rare in the reference messages.")
        if p["caps_fraction"] <= .02 and f["caps_fraction"] >= .28 and f["words"] >= 8:
            add(12, "Capitalization differs from the contact's mostly lowercase writing.")
        if p["avg_word_chars"] > 0 and f["words"] >= 10:
            drift = abs(f["avg_word_chars"] - p["avg_word_chars"])
            if drift >= 1.8:
                add(min(14, round(5 * drift)),
                    "Typical word length differs from the contact's usual vocabulary.")
        # Sparse overlap alone is a weak signal: different conversation topics
        # use different words. Never let this dominate the result.
        top = set(p["top_words"][:14])
        if len(top) >= 6 and len(set(_words(incoming))) >= 13 and not (top & set(_words(incoming))):
            add(6, "Few of the contact's recurring words appear here (topic may explain this).")

    risks = []
    if MONEY.search(incoming): risks.append("Mentions money or a transfer; context and legitimacy need verification.")
    if URGENCY.search(incoming): risks.append("Contains urgency or emergency language.")
    if SECRECY.search(incoming): risks.append("Discourages calling or independent verification.")
    if CREDENTIAL.search(incoming): risks.append("Mentions sensitive credentials or verification codes.")
    if URL.search(incoming): risks.append("Includes a link that has not been independently checked.")

    score = min(100, score)
    if not enough:
        status = "INSUFFICIENT_TEXT"
    elif score >= 50:
        status = "STRONG_DEVIATION"
    elif score >= 22:
        status = "SOME_DEVIATION"
    else:
        status = "NO_CLEAR_DEVIATION"

    # Scores below the observation threshold are purposely not presented as
    # numeric zeros that users might misread as 0% chance of impersonation.
    show_score = score if enough and score >= 10 else None
    if not enough:
        evidence_quality = "LOW: message is too short for useful style comparison"
    elif p["sample_count"] < 30:
        evidence_quality = "LIMITED: collect at least 30 reference messages"
    else:
        evidence_quality = "EXPERIMENTAL: one message cannot reliably establish identity"
    return {
        "style_status": status,
        "style_indicator_score": show_score,
        "raw_style_indicator": score,
        "style_signals": findings,
        "scam_signals": risks,
        "sample_count": p["sample_count"],
        "message_length": len(incoming),
        "evidence_quality": evidence_quality,
        "privacy": "Reference messages are processed locally and are not stored by this prototype.",
        "limitation": "Style changes and scam warning signs are separate. This uncalibrated score is NOT an impersonation probability. A low score does not prove who sent the message."
    }
