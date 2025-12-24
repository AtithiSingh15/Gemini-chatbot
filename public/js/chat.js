function logout() {
  localStorage.removeItem("token");
  window.location.href = "/login.html";
}

function clearChat() {
  document.getElementById("chat").innerHTML = "";
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

function useSuggestion(card) {
  document.getElementById("input").value = card.innerText;
}

async function sendMessage() {
  const input = document.getElementById("input");
  const chat = document.getElementById("chat");
  const msg = input.value.trim();

  if (!msg) return;

  chat.innerHTML += `<div class="user">${msg}</div>`;
  input.value = "";

  const loader = document.createElement("div");
  loader.className = "bot loading";
  loader.innerText = "Just a sec...";
  chat.appendChild(loader);

  const res = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": localStorage.getItem("token")
    },
    body: JSON.stringify({ message: msg })
  });

  const data = await res.json();
  loader.remove();

  chat.innerHTML += `<div class="bot">${data.reply}</div>`;
}
