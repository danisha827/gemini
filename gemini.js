async function runChat(prompt) {

    const API_KEY = "AQ.Ab8RN6JIi5F75kFfLbDmgYJIWfABf1hPBCIKGkBMXIsUoX7U1Q";

    const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.6-flash:generateContent",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json",
                "x-goog-api-key": API_KEY
            },

            body: JSON.stringify({
                contents: [
                    {
                        parts: [
                            {
                                text: prompt
                            }
                        ]
                    }
                ]
            })
        }
    );

    const data = await response.json();

    return data.candidates[0].content.parts[0].text;
}

export default runChat;