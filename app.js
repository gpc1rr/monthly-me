function saveMessage() {
  const month = document.getElementById("month").value;
  const mental = document.getElementById("mental").value;
  const study = document.getElementById("study").value;
  const good = document.getElementById("good").value;

  const message = {
    month: month,
    mental: mental,
    study: study,
    good: good
  };

  let messages = localStorage.getItem("messages");
  messages = messages ? JSON.parse(messages) : [];

  messages.push(message);
  localStorage.setItem("messages", JSON.stringify(messages));

  alert("Message Saved ");
  location.href = "view.html";
}

function showMessages() {
  const container = document.getElementById("messagesContainer");
  const messages = JSON.parse(localStorage.getItem("messages")) || [];

  container.innerHTML = "";

  if (messages.length === 0) {
    container.innerHTML = "<p class='hint'>No messages yet.</p>";
    return;
  }

  messages.forEach(msg => {
    const card = `
      <ons-card>
        <h3>${msg.month}</h3>
        <p><b>Mental:</b> ${msg.mental}</p>
        <p><b>Study:</b> ${msg.study}</p>
        <p><b>Good:</b> ${msg.good}</p>
      </ons-card>
    `;
    container.innerHTML += card;
  });
}