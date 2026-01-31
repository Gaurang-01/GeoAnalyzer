// test-key.ts
const API_KEY = "AIzaSyCfycoBPJRouxqHGuXlqER6X3OL_AMFIXg"; // <--- PASTE YOUR KEY INSIDE THESE QUOTES

async function testConnection() {
  console.log("🚀 Testing Gemini Connection...");
  
  // We use the "Flash" model on the "v1beta" endpoint
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;
  
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: "Hello, are you working?" }] }]
      })
    });

    if (response.ok) {
      const data = await response.json();
      console.log("✅ SUCCESS! The API returned:");
      console.log(data.candidates[0].content.parts[0].text);
    } else {
      console.error("❌ FAILED. Status:", response.status);
      console.error("Reason:", await response.text());
    }
  } catch (err) {
    console.error("❌ NETWORK ERROR:", err);
  }
}

testConnection();