async function getMessages() {
  const res = await fetch("http://localhost:8080/messages");
  const messages = await res.json();
  return messages;
}

async function createMessage(text) {
  const res = await fetch("http://localhost:8080/messages", {
    method: "POST",
    body: JSON.stringify({ text: text }),
    headers: {
      "Content-Type": "application/json",
    },
  });
  const result = await res.json();
  return result;
}

async function main() {
  const root = document.getElementById("root");

  setInterval(async () => {
    const messages = await getMessages();

    root.innerHTML = "";

    let messagesDiv = "";
    messages.forEach((el) => {
      messagesDiv += `<div class="message_text">${el.text}</div>`;
    });
    root.innerHTML = messagesDiv;
  }, 5000);

  const btn = document.getElementById("btn");

  btn.addEventListener("click", () => {
    const input = document.getElementById("input");
    const text = input.value;

    createMessage(text);
  });
}

main();
