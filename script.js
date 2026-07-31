const generateBtn = document.getElementById("generateBtn");
const output = document.getElementById("output");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");

generateBtn.addEventListener("click", async () => {

    const data = {
        recipientName: document.getElementById("recipientName").value,
        recipientEmail: document.getElementById("recipientEmail").value,
        subject: document.getElementById("subject").value,
        purpose: document.getElementById("template").value ||
                 document.getElementById("purpose").value,
        tone: document.getElementById("tone").value,
        length: document.getElementById("length").value
    };

    generateBtn.disabled = true;
    generateBtn.innerHTML = "⏳ Generating Email...";
    output.value = "";

    try {

        const response = await fetch("https://slight-harmony-expression-saved.trycloudflare.com/webhook/generate-email", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        output.value = result[0].email;

    } catch (error) {

    console.error("Error:", error);

    if (error instanceof Error) {
        output.value = error.message;
    } else {
        output.value = "Unknown error";
    }
    }
    generateBtn.disabled = false;
    generateBtn.innerHTML = "✨ Generate Email";

});

copyBtn.addEventListener("click", () => {

    if (output.value === "") {
        alert("No email to copy!");
        return;
    }

    navigator.clipboard.writeText(output.value);
    alert("✅ Email copied successfully!");

});

clearBtn.addEventListener("click", () => {

    output.value = "";

    document.getElementById("recipientName").value = "";
    document.getElementById("recipientEmail").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("purpose").value = "";

    document.getElementById("template").selectedIndex = 0;
    document.getElementById("tone").selectedIndex = 0;
    document.getElementById("length").selectedIndex = 0;

});
