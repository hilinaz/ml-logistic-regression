document
  .getElementById("predictForm")
  .addEventListener("submit", async function (e) {
    e.preventDefault(); // Prevent form from refreshing the page

    // Get input values
    const sepalLength = parseFloat(
      document.getElementById("sepal_length").value
    );
    const sepalWidth = parseFloat(document.getElementById("sepal_width").value);
    const petalLength = parseFloat(
      document.getElementById("petal_length").value
    );
    const petalWidth = parseFloat(document.getElementById("petal_width").value);

    // Basic validation
    if (
      isNaN(sepalLength) ||
      isNaN(sepalWidth) ||
      isNaN(petalLength) ||
      isNaN(petalWidth)
    ) {
      alert("Please enter valid numbers for all features.");
      return;
    }

    // Prepare features array (same order backend expects)
    const features = [sepalLength, sepalWidth, petalLength, petalWidth];

    try {
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ features: features }),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();

      // Display result
      const resultText = `Predicted Species: ${data.species}`;
      const resultElement = document.getElementById("result");
      resultElement.innerText = resultText;
      resultElement.style.color = "blue";
    } catch (error) {
      console.error("Error:", error);
      const resultElement = document.getElementById("result");
      resultElement.innerText =
        "Error predicting. Make sure backend is running!";
      resultElement.style.color = "red";
    }
  });
