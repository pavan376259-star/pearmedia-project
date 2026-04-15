const API_KEY = "AIzaSyCa80cT4vWR87cvSFEr_kJM3TJXBDlVC88";

// TEXT ENHANCEMENT
async function enhanceText() {
    const text = document.getElementById("inputText").value;

    const response = await fetch(
        "https://api-inference.huggingface.co/models/gpt2",
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ inputs: text })
        }
    );

    const data = await response.json();

    document.getElementById("enhancedText").innerText =
        data[0]?.generated_text || "Enhancement failed";
}

// IMAGE GENERATION
async function generateImage() {
    const prompt = document.getElementById("enhancedText").innerText;

    const response = await fetch(
        "https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-2",
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ inputs: prompt })
        }
    );

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);

    document.getElementById("outputImage").src = url;
}

// IMAGE PREVIEW
document.getElementById("imageUpload").addEventListener("change", function (e) {
    const file = e.target.files[0];
    const url = URL.createObjectURL(file);
    document.getElementById("previewImage").src = url;
});

// IMAGE ANALYSIS
async function analyzeImage() {
    const fileInput = document.getElementById("imageUpload").files[0];

    const response = await fetch(
        "https://api-inference.huggingface.co/models/google/vit-base-patch16-224",
        {
            method: "POST",
            headers: {
                Authorization: `Bearer ${API_KEY}`
            },
            body: fileInput
        }
    );

    const data = await response.json();

    document.getElementById("imageAnalysis").innerText =
        data[0]?.label || "Analysis failed";
}