const axios = require('axios');

const getAIRecommendation = async (req, res) => {
    try {
        const { employee } = req.body;
        
        if (!employee) {
            return res.status(400).json({ message: 'Employee data is required' });
        }

        const prompt = `
            Analyze the following employee data and provide:
            1. Promotion Recommendation (Yes/No with brief reason)
            2. Training Suggestions (based on skills and performance)
            3. AI Feedback Generation (short paragraph)
            
            Employee Details:
            Name: ${employee.name}
            Department: ${employee.department}
            Skills: ${employee.skills.join(', ')}
            Performance Score: ${employee.performanceScore}/100
            Years of Experience: ${employee.experience}
            
            Return the output in a clear JSON structure with keys: "promotionRecommendation", "trainingSuggestions", "feedback".
        `;

        // Assuming OPENROUTER_API_KEY is available
        const apiKey = process.env.OPENROUTER_API_KEY;
        if (!apiKey || apiKey === 'your_openrouter_api_key_here') {
             // Mock response if no key is provided yet to prevent crash during testing
             return res.json({
                promotionRecommendation: employee.performanceScore > 80 ? "Yes, highly recommended." : "No, needs improvement.",
                trainingSuggestions: ["Advanced Communication", "Leadership Training"],
                feedback: "This is a mock AI response since the OpenRouter API key is not configured."
             });
        }

        const response = await axios.post('https://openrouter.ai/api/v1/chat/completions', {
            model: 'google/gemini-pro', // or any other model on OpenRouter
            messages: [{ role: 'user', content: prompt }],
            response_format: { type: 'json_object' }
        }, {
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'HTTP-Referer': 'http://localhost:5000',
                'X-Title': 'ESE Project',
                'Content-Type': 'application/json'
            }
        });

        const aiResponseText = response.data.choices[0].message.content;
        
        let parsedResponse;
        try {
            parsedResponse = JSON.parse(aiResponseText);
        } catch(e) {
            // fallback if the model doesn't return clean JSON
            parsedResponse = {
                promotionRecommendation: "Could not parse",
                trainingSuggestions: [],
                feedback: aiResponseText
            };
        }

        res.json(parsedResponse);
    } catch (error) {
        console.error("AI API Error:", error.response?.data || error.message);
        res.status(500).json({ message: 'Failed to generate AI recommendation' });
    }
};

module.exports = { getAIRecommendation };
