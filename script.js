document.getElementById("chat-form").addEventListener("submit", function (e) {
    e.preventDefault();
    const question = document.getElementById("user-input").value;

    // Display user question
    const chatBox = document.getElementById("chat-box");
    const userDiv = document.createElement("div");
    userDiv.className = "message user";
    userDiv.textContent = question;
    chatBox.appendChild(userDiv);

    // Send question to the API
    fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=AIzaSyB1itm4CqLXX0S1g-l2aPfRwo3w5dMBtR0", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            contents: [{ parts: [{ text: question }] }]
        })
    })
    .then(response => response.json())
    .then(data => {
        const reply = data.candidates[0].content.parts[0].text;

        // Display GPT response
        const botDiv = document.createElement("div");
        botDiv.className = "message bot";
        botDiv.textContent = reply;
        chatBox.appendChild(botDiv);

        chatBox.scrollTop = chatBox.scrollHeight;
    });

    document.getElementById("user-input").value = "";
});