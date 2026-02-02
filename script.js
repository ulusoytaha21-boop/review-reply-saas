const generateBtn = document.getElementById("generateBtn");
const reviewInput = document.getElementById("review");
const businessTypeSelect = document.getElementById("businessType");
const toneSelect = document.getElementById("tone");
const output = document.getElementById("output");

generateBtn.addEventListener("click", async () => {
  const review = reviewInput.value.trim();
  const businessType = businessTypeSelect.value;
  const tone = toneSelect.value;

  if (!review || !businessType || !tone) {
    output.textContent = "⚠️ Please fill in all fields.";
    return;
  }

  output.textContent = "Generating reply...";

  try {
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ review, businessType, tone })
    });

    const data = await res.json();

    if (data.error) {
      output.textContent = "❌ " + data.error;
      return;
    }

    output.textContent = data.reply;

  } catch (err) {
    output.textContent = "❌ Connection error. Please try again.";
  }
});
