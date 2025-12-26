function sendMessage() {
    const input = document.getElementById("input");
    const messages = document.getElementById("messages");

    if (input.value.trim() === "") return;

    const msg = document.createElement("div");
    msg.className = "msg sent";
    msg.textContent = input.value;

    messages.appendChild(msg);
    messages.scrollTop = messages.scrollHeight;

    input.value = "";
}
