import axios from "axios";

export const AIResponse = async (companyName) => {
    try {
        const response = await axios.post(
            "https://api.gtwy.ai/api/v2/model/chat/completion",
            {
                user: companyName,
                agent_id: "696a7191eee863e59dd33e24"
            },
            {
                headers: {
                    "pauthkey": process.env.PAUTH_KEY,
                    "Content-Type": "application/json"
                }
            }
        );

        if (response.data.success && response.data.response.data.content) {
            const contentString = response.data.response.data.content;
            try {
                const content = JSON.parse(contentString);
                return {
                    success: true,
                    source: "ai",
                    data: content
                };
            } catch (parseError) {
                console.error("Error parsing AI response content:", parseError);
                return {
                    success: false,
                    message: "Failed to parse AI response"
                };
            }
        }

        return {
            success: false,
            message: "Invalid response from AI provider"
        };

    } catch (error) {
        console.error("AI Service Error:", error.message);
        if (error.response) {
            console.error("API Response Status:", error.response.status);
            console.error("API Response Data:", JSON.stringify(error.response.data, null, 2));
        }
        return {
            success: false,
            message: `AI service unavailable: ${error.message}`
        };
    }
};
