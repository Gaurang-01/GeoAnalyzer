// find-models.ts
const API_KEY = "AIzaSyCfycoBPJRouxqHGuXlqER6X3OL_AMFIXg"; // <--- PASTE KEY HERE

async function listModels() {
  console.log("🔍 Asking Google for available models...");
  const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;
  
  const response = await fetch(url);
  const data = await response.json();

  if (data.models) {
    console.log("\n✅ YOU HAVE ACCESS TO THESE MODELS:");
    data.models.forEach((m: any) => {
      // Only show models that can generate text
      if (m.supportedGenerationMethods.includes("generateContent")) {
        console.log(`   👉 ${m.name.replace("models/", "")}`);
      }
    });
  } else {
    console.log("❌ Error:", data);
  }
}

listModels();