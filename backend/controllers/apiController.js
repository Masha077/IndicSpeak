const { GoogleGenerativeAI } = require("@google/generative-ai");
const googleTTS = require("google-tts-api");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const GEMINI_MODEL = "gemini-2.5-flash";

// Retry function for Gemini 503 error
async function generateWithRetry(prompt, retries = 3) {
  const model = genAI.getGenerativeModel({
    model: GEMINI_MODEL
  });

  for (let i = 0; i < retries; i++) {
    try {
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (error) {
      console.error(`Gemini attempt ${i + 1} failed:`, error.message);

      if (error.status === 503 && i < retries - 1) {
        await new Promise(resolve => setTimeout(resolve, 2000));
      } else {
        throw error;
      }
    }
  }
}

// CHAT
exports.chat = async (req, res) => {
  try {
    const { chatHistory, message, language, type, nativeLanguage } = req.body;

    const userMessage =
      message ||
      chatHistory?.[chatHistory.length - 1]?.content ||
      "Hello";

    const targetLanguage = language || "Hindi";
    const learnerLanguage = nativeLanguage || "English";

    const prompt = `
You are IndicSpeak, an AI Indian language tutor.

Target language: ${targetLanguage}
Learner's known/native language: ${learnerLanguage}
Chat type: ${type || "tutor"}

User asked:
"${userMessage}"

Rules:
1. Answer according to the user's exact question.
2. Do NOT always say Namaste.
3. If the user asks about colors, teach colors.
4. If the user asks about greetings, teach greetings.
5. If the user asks for translation, translate clearly.
6. Be beginner-friendly.
7. Keep response short but useful.
8. Use only the selected target language, not another Indian language.

Always respond in this format:

**Target Language (Script):**
...

**Transliteration (Latin):**
...

**English Meaning:**
...

**Native Explanation (${learnerLanguage}):**
...
`;

    const response = await generateWithRetry(prompt);

    res.json({
      success: true,
      response
    });

  } catch (error) {
    console.error("Gemini Error:", error);

    res.status(500).json({
      success: false,
      response: "Gemini is busy right now. Please try again in a few seconds."
    });
  }
};

// TRANSLATE
exports.translate = async (req, res) => {
  try {
    const { text, targetLanguage, nativeLanguage } = req.body;

    const prompt = `
Translate this into ${targetLanguage || "Hindi"}:

"${text}"

Return in this format:

**Target Language (Script):**
...

**Transliteration (Latin):**
...

**English Meaning:**
...

**Native Explanation (${nativeLanguage || "English"}):**
...
`;

    const response = await generateWithRetry(prompt);

    res.json({
      success: true,
      response
    });

  } catch (error) {
    console.error("Translate Error:", error);

    res.status(500).json({
      success: false,
      response: "Translation service is busy. Please try again."
    });
  }
};

// PRONUNCIATION EVALUATION
exports.evaluatePronunciation = (req, res) => {
  const { text, language } = req.body;

  console.log(`[POST /api/pronunciation/evaluate] ${language}: ${text}`);

  res.json({
    success: true,
    score: 85,
    comment: "Good pronunciation attempt.",
    mistakes: "Try to pronounce the vowel sounds more clearly.",
    tips: "Listen once, then repeat slowly."
  });
};

// TEXT TO SPEECH
exports.textToSpeech = async (req, res) => {
  try {
    const { text, language } = req.body;

    console.log(`[POST /api/text-to-speech] ${language}: ${text}`);

    const languageMap = {
      Hindi: "hi",
      Tamil: "ta",
      Malayalam: "ml",
      Telugu: "te",
      Kannada: "kn",
      Bengali: "bn",
      Marathi: "mr",
      Gujarati: "gu",
      Punjabi: "pa"
    };

    const langCode = languageMap[language] || "hi";

    const base64Audio = await googleTTS.getAudioBase64(text, {
      lang: langCode,
      slow: false,
      host: "https://translate.google.com",
      timeout: 10000
    });

    res.json({
      success: true,
      audioBase64: base64Audio,
      mimeType: "audio/mpeg"
    });

  } catch (error) {
    console.error("TTS Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate audio"
    });
  }
};

// SPEECH TO TEXT
exports.speechToText = (req, res) => {
  res.json({
    success: true,
    transcript: "Simulated speech transcript."
  });
};