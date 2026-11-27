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

sendBtn.addEventListener("click", () => {
  const text = msgInput.value.trim();
  if (!text) return;
  addMessage("YOU: " + text, true);
  msgInput.value = "";
  setTimeout(() => {
    addMessage("J.A.R.V.I.S: Online and ready, Jani.", false);
  }, 400);
});
