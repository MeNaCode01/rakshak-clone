
import { create } from 'ipfs-http-client';
import Express from 'express';
import cors from 'cors';
import fs from 'fs';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

//pinata gateway added 

//gateway - https://amaranth-added-parrotfish-511.mypinata.cloud
import axios from 'axios';
import FormData from 'form-data';
const JWT = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiJmNjU0ZTNkNi03ZGY0LTQ0NzEtODJlMy05MjNjMDUxNzVmNDQiLCJlbWFpbCI6ImRhdmVkbWoxNzI1QGdtYWlsLmNvbSIsImVtYWlsX3ZlcmlmaWVkIjp0cnVlLCJwaW5fcG9saWN5Ijp7InJlZ2lvbnMiOlt7ImlkIjoiRlJBMSIsImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxfSx7ImlkIjoiTllDMSIsImRlc2lyZWRSZXBsaWNhdGlvbkNvdW50IjoxfV0sInZlcnNpb24iOjF9LCJtZmFfZW5hYmxlZCI6ZmFsc2UsInN0YXR1cyI6IkFDVElWRSJ9LCJhdXRoZW50aWNhdGlvblR5cGUiOiJzY29wZWRLZXkiLCJzY29wZWRLZXlLZXkiOiIwOTk5OTE3NjlmMzNjYWRjNjFhMiIsInNjb3BlZEtleVNlY3JldCI6IjcwZjVmZjlkOWU2OGRhM2I3NjUyMWI5MzVlMzk3ZDk2YzUwOTU0OTgyZGU5YTQ5NTVkMTk0ZTRmOTg3ZDMyODYiLCJpYXQiOjE3MTcxNjY2NDV9.AnzcPJ3F2ImEnH2rMrXmSCHjo-E8HjrDx8rAhxrCxVw";

dotenv.config();
const PORT = 3000;
const app = Express();

app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

const corsOptions = {
    origin: "*",
};

app.use(Express.json());
app.use(cors(corsOptions));

const ipfsClient = create({
    host: "localhost",
    port: 5001,
    protocol: 'http',
});


const addFileToIPFS = async (file) => {

    fs.writeFileSync('./fetched_image.jpg', file);
    console.log('Image file fetched from IPFS and saved as fetched_image.jpg');

    const formData = new FormData();
    const src = "./fetched_image.jpg";
    
    const f = fs.createReadStream(src)
    formData.append('file', f)
    
    const pinataMetadata = JSON.stringify({
      name: 'File name',
    });
    formData.append('pinataMetadata', pinataMetadata);
    
    const pinataOptions = JSON.stringify({
      cidVersion: 0,
    })
    formData.append('pinataOptions', pinataOptions);

    try{
      const res = await axios.post("https://api.pinata.cloud/pinning/pinFileToIPFS", formData, {
        maxBodyLength: "Infinity",
        headers: {
          'Content-Type': `multipart/form-data; boundary=${formData._boundary}`,
          'Authorization': `Bearer ${JWT}`
        }
      });
      return res.data;
    } catch (error) {
      console.log(error);
    }
}

const getFile = async (hash) => {
    try {
        const chunks = [];
        for await (const chunk of ipfsClient.cat(hash)) {
            chunks.push(chunk);
        }
        return Buffer.concat(chunks);
    } catch (error) {
        console.error('Error fetching file from IPFS:', error);
        throw error;
    }
};

app.get('/', async(req, res)=>{
    res.send("main page");
})

app.get('/img/:cid', async (req, res) => {
    try {
        const exampleCID = req.params.cid;
        console.log(exampleCID);

        try {
            const data = await getFile(exampleCID);
            console.log(data);
            const fileSignature = data.toString('hex', 0, 4);
            let filePath = '';

            if (fileSignature === '89504e47') {
                filePath = '../client/src/assets/img_file.png';
            } else if (fileSignature === 'ffd8ffe0' || fileSignature === 'ffd8ffe1') {
                filePath = '../client/src/assets/img_file.jpg';
            } else if (fileSignature === 'ffd8ffe0' || fileSignature === 'ffd8ffe1') {
                filePath = '../client/src/assets/img_file.jpeg';
            } else {
                console.log('File type: Unknown');
                res.status(400).json("File type is unknown.");
                return;
            }

            fs.writeFileSync(filePath, data);
            res.status(200).json("File added successfully.");
        } catch (error) {
            console.error(error);
            res.status(400).json("Failed to fetch and save the file.");
        }
    } catch (error) {
        console.error(error);
        res.status(500).json("Internal server error.");
    }
});


app.post('/share', async (req, res) => {
    try {
        console.log("/share");
        const base64Data = req.body.fileData;
        const matches = base64Data.match(/^data:(.+);base64,(.+)$/);
        if (!matches || matches.length !== 3) {
            throw new Error('Invalid base64 data format.');
        }
        const [, mimeType, base64EncodedData] = matches;
        const fileExtension = mimeType.split('/')[1];
        const fileName = `output.${fileExtension}`;

        const imageData = Buffer.from(base64Data.split(',')[1], 'base64');
        fs.writeFileSync(fileName, imageData);

        const result = await addFileToIPFS(imageData);
        console.log(result);
        return res.json(result);
        
    } catch (error) {
        console.error('Error processing request:', error);
    }
});

// Rate limiting and request queuing
let isProcessingRequest = false;
const requestQueue = [];
let lastRequestTime = 0;
const MIN_REQUEST_INTERVAL = 3000; // 3 seconds between requests

// Disease prediction endpoint
app.post('/disease-prediction', async (req, res) => {
    try {
        const { symptoms, medicalHistory, duration, severity } = req.body;
        
        if (!symptoms || !medicalHistory || !duration || !severity) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ success: false, error: 'Server missing GEMINI_API_KEY' });
        }

        const payload = {
            contents: [{
                parts: [{
                    text: `As a medical AI assistant, provide a concise assessment for the following patient details. Answer in bullet points with clear, actionable items.

Symptoms: ${symptoms}
Medical History: ${medicalHistory}
Duration: ${duration}
Severity: ${severity}

Return sections:
- Possible conditions (top 3)
- Next steps (tests/consultations)
- Home care advice
- Red flags (when to seek urgent care)

Disclaimer: Educational information only; not a substitute for professional medical advice.`
                }]
            }]
        };

        // Rate limiting: Ensure minimum time between requests
        const timeSinceLastRequest = Date.now() - lastRequestTime;
        if (timeSinceLastRequest < MIN_REQUEST_INTERVAL) {
            const waitTime = MIN_REQUEST_INTERVAL - timeSinceLastRequest;
            console.log(`⏳ Rate limiting: waiting ${waitTime}ms before processing request...`);
            await new Promise(resolve => setTimeout(resolve, waitTime));
        }
        
        // Wait if another request is being processed
        if (isProcessingRequest) {
            console.log('⏳ Another request is being processed, waiting...');
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
        
        lastRequestTime = Date.now();
        
        isProcessingRequest = true;
        
        try {
            // Try Gemini API with improved retry logic
            let apiSuccess = false;
            let apiResponse = null;
            
            for (let attempt = 1; attempt <= 3; attempt++) {
                try {
                    console.log(`Attempting Gemini API call (attempt ${attempt}/3)...`);
                    
                    const response = await axios.post(
                        `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
                        payload,
                        { 
                            headers: { 
                                'Content-Type': 'application/json',
                                'User-Agent': 'Rakshak-Medical-App/1.0'
                            }, 
                            timeout: 30000, // Increased timeout to 30 seconds
                            maxRedirects: 5,
                            validateStatus: function (status) {
                                return status >= 200 && status < 300; // Only resolve for 2xx status codes
                            }
                        }
                    );
                    
                    if (
                        response.data &&
                        response.data.candidates &&
                        response.data.candidates[0] &&
                        response.data.candidates[0].content &&
                        response.data.candidates[0].content.parts
                    ) {
                        apiSuccess = true;
                        apiResponse = response.data.candidates[0].content.parts[0].text;
                        console.log('✅ Gemini API call successful!');
                        break;
                    }
                } catch (err) {
                    console.log(`❌ Gemini API attempt ${attempt} failed:`, err.message);
                    if (err.response) {
                        console.log('Response status:', err.response.status);
                        console.log('Response data:', err.response.data);
                        
                        // Special handling for 503 (overloaded) errors
                        if (err.response.status === 503) {
                            console.log('🚨 API is overloaded - using longer delays');
                        }
                    }
                    
                    // Wait before retry with longer delays for 503 errors
                    if (attempt < 3) {
                        let waitTime;
                        if (err.response?.status === 503) {
                            // Longer delays for overloaded API: 5s, 10s, 15s
                            waitTime = attempt * 5000;
                        } else {
                            // Standard exponential backoff: 2s, 4s
                            waitTime = Math.pow(2, attempt) * 1000;
                        }
                        console.log(`Waiting ${waitTime}ms before retry...`);
                        await new Promise(resolve => setTimeout(resolve, waitTime));
                    }
                }
            }
        
            if (apiSuccess && apiResponse) {
                return res.json({ success: true, answer: apiResponse });
            }

            // Fallback mock response (customized based on input)
            console.log('⚠️ Using fallback mock response due to API issues');
            const mockResponse = `
**Medical Assessment for: ${symptoms}**

**Possible Conditions:**
• Based on your symptoms: ${symptoms}
• Considering your medical history: ${medicalHistory}
• Duration of ${duration} suggests ${severity} severity

**Next Steps:**
• Consult a healthcare professional for proper evaluation
• Consider relevant diagnostic tests based on symptoms
• Monitor symptoms and document any changes

**Home Care Advice:**
• Rest and avoid activities that worsen symptoms
• Monitor symptoms closely and keep a symptom diary
• Maintain a healthy lifestyle with proper nutrition
• Stay hydrated and get adequate sleep

**Red Flags (Seek Urgent Care):**
• Worsening of symptoms
• New or severe symptoms
• Difficulty breathing or chest pain
• High fever or signs of infection
• Any concerning changes in condition

*Disclaimer: This is educational information only. Please consult a healthcare professional for proper medical advice. The AI service is currently experiencing high load, so this is a general response.*
            `;
            
            return res.json({ success: true, answer: mockResponse });
        } finally {
            // Always reset the processing flag
            isProcessingRequest = false;
        }
    } catch (error) {
        console.error('Error in disease prediction:', error);
        isProcessingRequest = false; // Reset flag on error
        res.status(500).json({ 
            success: false, 
            error: 'Unable to generate medical advice. Please try again.' 
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});
