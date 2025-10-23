import axios from 'axios';

const apiKey = 'AIzaSyAiIrvqNy145JxUpyuxYVjLAjL8RQsiysU';

const testAPI = async () => {
    try {
        console.log('Testing Gemini API with key:', apiKey.substring(0, 10) + '...');
        
        // Test with a simple medical query similar to what the form would send
        const payload = {
            contents: [{
                parts: [{
                    text: `As a medical AI assistant, provide a concise assessment for the following patient details. Answer in bullet points with clear, actionable items.

Symptoms: chest pain
Medical History: hypertension
Duration: 2 days
Severity: moderate

Return sections:
- Possible conditions (top 3)
- Next steps (tests/consultations)
- Home care advice
- Red flags (when to seek urgent care)

Disclaimer: Educational information only; not a substitute for professional medical advice.`
                }]
            }]
        };

        console.log('Testing medical query with gemini-2.5-flash...');
        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
            payload,
            { 
                headers: { 
                    'Content-Type': 'application/json',
                    'User-Agent': 'Rakshak-Medical-App/1.0'
                }, 
                timeout: 30000,
                maxRedirects: 5,
                validateStatus: function (status) {
                    return status >= 200 && status < 300;
                }
            }
        );

        console.log('✅ API Response received!');
        console.log('Response structure:', {
            hasCandidates: !!response.data.candidates,
            candidatesLength: response.data.candidates?.length,
            hasContent: !!response.data.candidates?.[0]?.content,
            hasParts: !!response.data.candidates?.[0]?.content?.parts
        });
        
        if (response.data.candidates?.[0]?.content?.parts?.[0]?.text) {
            console.log('✅ Generated text preview:', response.data.candidates[0].content.parts[0].text.substring(0, 200) + '...');
        }
        
    } catch (error) {
        console.error('❌ API Error:');
        console.error('Status:', error.response?.status);
        console.error('Error:', error.response?.data);
        console.error('Message:', error.message);
        
        if (error.code === 'ECONNABORTED') {
            console.error('This is a timeout error - the API is taking too long to respond');
        }
        if (error.response?.status === 503) {
            console.error('Service Unavailable - Google AI service is temporarily down');
        }
    }
};

testAPI();
