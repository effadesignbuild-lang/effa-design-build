const greetingEl = document.getElementById("greeting");
const reloadBtn = document.getElementById("reload-btn");

async function loadGreeting() {
  const response = await fetch("/api/greeting");
  const data = await response.json();
  greetingEl.textContent = data.message;
}

reloadBtn.addEventListener("click", loadGreeting);

loadGreeting();
