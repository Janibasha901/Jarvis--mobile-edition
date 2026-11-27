const chat = document.getElementById("chat");
const msgInput = document.getElementById("msg");
const sendBtn = document.getElementById("send");

function addMessage(text, isUser) {
  const div = document.createElement("div");
  div.className = isUser ? "msg user" : "msg";
  div.textContent = text;
  chat.appendChild(div);
  chat.scrollTop = chat.scrollHeight;
}

let apiKey = localStorage.getItem("jarvis_api_key");
if (!apiKey) {
  addMessage("J.A.R.V.I.S: Please paste your Gemini API Key below and press SEND to activate.", false);
} else {
  addMessage("J.A.R.V.I.S: AI Brain Online. How can I help you, Jani?", false);
}

// Text-to-Speech: J.A.R.V.I.S మాట్లాడటానికి
function speak(text) {
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 1.0;
  utterance.pitch = 1.0;
  window.speechSynthesis.speak(utterance);
}

async function askGemini(prompt) {
  try {
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: "You are J.A.R.V.I.S, a helpful AI assistant for Jani. Reply concisely: " + prompt }] }]
        })
      }
    );
    const data = await res.json();
    if (data.error) {
      localStorage.removeItem("jarvis_api_key");
      apiKey = null;
      return "Error: " + data.error.message + ". Please paste a valid API Key.";
    }
    return data.candidates[0].content.parts[0].text;
  } catch (e) {
    return "Network Error. Please check your connection.";
  }
}

sendBtn.addEventListener("click", async () => {
  const text = msgInput.value.trim();
  if (!text) return;
  msgInput.value = "";

  if (!apiKey) {
    if (text.startsWith("AIza") || text.startsWith("AQ.")) {
      localStorage.setItem("jarvis_api_key", text);
      apiKey = text;
      const msg = "J.A.R.V.I.S: API Key saved securely! Ask me anything now, Jani.";
      addMessage(msg, false);
      speak(msg);
    } else {
      const msg = "J.A.R.V.I.S: Invalid key. Key must start with 'AQ.' or 'AIza'. Try again.";
      addMessage(msg, false);
      speak(msg);
    }
    return;
  }

  addMessage("YOU: " + text, true);
  addMessage("J.A.R.V.I.S: Thinking...", false);
  const reply = await askGemini(text);
  const fullReply = "J.A.R.V.I.S: " + reply;
  chat.lastChild.textContent = fullReply;
  speak(reply);
});
