// Wait for the DOM to be fully loaded before running the script
document.addEventListener("DOMContentLoaded", () => {
  // Get references to the HTML elements we need to interact with
  const messageForm = document.getElementById("message-form");
  const messageInput = document.getElementById("message-input");
  const messageLog = document.getElementById("message-log");
  const statusEl = document.getElementById("status");
  const socket = io();

  // Update connection status
  socket.on("connect", () => {
    if (statusEl) statusEl.textContent = "Connected";
  });
  socket.on("disconnect", () => {
    if (statusEl) statusEl.textContent = "Disconnected";
  });

  // Receive messages — register once
  socket.on("chat message", (msg) => {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message", "received");
    messageElement.textContent = msg;
    messageLog.appendChild(messageElement);
    messageLog.scrollTop = messageLog.scrollHeight;
  });

  // Add an event listener for the form's submit event
  messageForm.addEventListener("submit", (event) => {
    // 1. Prevent the default form submission behavior (page reload)
    event.preventDefault();

    // 2. Get the message text from the input field and trim whitespace
    const messageText = messageInput.value.trim();

    // 3. Check if the input is not empty
    if (messageText !== "") {
      // 4. Create a new div element for the message
      const messageElement = document.createElement("div");
      messageElement.classList.add("message", "sent"); // Add CSS classes for styling
      messageElement.textContent = messageText;

      // 5. Emit and append the new message element to the message log
      socket.emit("chat message", messageText);
      messageLog.appendChild(messageElement);

      // 6. Clear the input field for the next message
      messageInput.value = "";

      // 7. Scroll to the bottom of the message log to show the newest message
      messageLog.scrollTop = messageLog.scrollHeight;
    }
  });
});
