const BASE_URL = "http://localhost:5000/api";

// CHAT
export async function generateChatResponse(
    chatHistory: any[],
    language?: string,
    type?: string,
    explainInEnglish?: boolean,
    nativeLanguage?: string
) {
    try {
        const response = await fetch(`${BASE_URL}/chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                chatHistory,
                language,
                type,
                explainInEnglish,
                nativeLanguage,
            }),
        });

        const data = await response.json();
        return data.response || data.message || "No response";
    } catch (error) {
        console.error("Chat API Error:", error);
        throw error;
    }
}

// PRONUNCIATION
export async function evaluatePronunciation(
    text: string,
    audioBase64: string,
    language?: string,
    nativeLanguage?: string
) {
    try {
        const response = await fetch(
            `${BASE_URL}/pronunciation/evaluate`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    text,
                    audioBase64,
                    language,
                    nativeLanguage,
                }),
            }
        );

        return await response.json();
    } catch (error) {
        console.error("Pronunciation API Error:", error);
        throw error;
    }
}

// TEXT TO SPEECH
export async function generateSpeech(
    text: string,
    language?: string,
    voice?: string,
    speed?: number,
    pitch?: number
) {
    try {
        const response = await fetch(`${BASE_URL}/text-to-speech`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                text,
                language,
                voice,
                speed,
                pitch,
            }),
        });

        const data = await response.json();
        if (data.success && data.audioBase64) {
            return data.audioBase64;
        }
        return null;
    } catch (error) {
        console.error("TTS API Error:", error);
        throw error;
    }
}

// SPEECH TO TEXT
export async function speechToText(
    audioBlob: Blob,
    language?: string,
    settings?: any,
    extra?: any
) {
    try {
        const formData = new FormData();
        formData.append("audio", audioBlob);

        if (language) {
            formData.append("language", language);
        }

        const response = await fetch(
            `${BASE_URL}/speech-to-text`,
            {
                method: "POST",
                body: formData,
            }
        );

        return await response.json();
    } catch (error) {
        console.error("STT API Error:", error);
        throw error;
    }
}