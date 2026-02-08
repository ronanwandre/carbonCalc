document.addEventListener("DOMContentLoaded", function () {
  CONFIG.populateDatalist();
  CONFIG.setupDistanceAutofill();

  const calculatorForm = document.getElementById("calculator-form");
  calculatorForm.addEventListener("submit", handleFormSubmit);

  console.log("✅ Calculadora inicializada!");

  function handleFormSubmit(event) {
    event.preventDefault();

    const origin = document.getElementById("origin").value.trim();
    const destination = document.getElementById("destination").value.trim();
    const distance = parseFloat(document.getElementById("distance").value);
    const transportMode = document.querySelector(
      'input[name="transport"]:checked',
    ).value;

    if (!origin || !destination) {
      alert("⚠️ Por favor, preencha a origem e o destino.");
      return;
    }

    if (!distance || isNaN(distance)) {
      alert("⚠️ Por favor, preencha a distância da viagem.");
      return;
    }

    if (distance <= 0) {
      alert("⚠️ A distância deve ser maior que zero.");
      return;
    }

    const submitButton = calculatorForm.querySelector('button[type="submit"]');

    UI.showLoading(submitButton);
    UI.hideElement("results");
    UI.hideElement("comparison");
    UI.hideElement("carbon-credits");

    setTimeout(function () {
      try {
        const emission = Calculator.calculateEmission(distance, transportMode);
        const carEmission = Calculator.calculateEmission(distance, "car");

        let savings = null;
        if (transportMode !== "car") {
          savings = Calculator.calculateSavings(emission, carEmission);
        }

        const allModesComparison = Calculator.calculateAllModes(distance);
        const credits = Calculator.calculateCarbonCredits(emission);
        const creditPrice = Calculator.estimateCreditPrice(credits);

        const resultsData = {
          origin: origin,
          destination: destination,
          distance: distance,
          emission: emission,
          mode: transportMode,
          savings: savings,
        };

        const creditsData = {
          credits: credits,
          price: creditPrice,
        };

        const resultsHTML = UI.renderResults(resultsData);
        document.getElementById("results-content").innerHTML = resultsHTML;
        UI.showElement("results");

        const comparisonHTML = UI.renderComparison(
          allModesComparison,
          transportMode,
        );
        document.getElementById("comparison-content").innerHTML =
          comparisonHTML;
        UI.showElement("comparison");

        const creditsHTML = UI.renderCarbonCredits(creditsData);
        document.getElementById("carbon-credits-content").innerHTML =
          creditsHTML;
        UI.showElement("carbon-credits");

        UI.hideLoading(submitButton);
        UI.scrollToElement("results");
      } catch (error) {
        console.error("❌ Erro ao calcular emissões:", error);
        alert(
          "❌ Ocorreu um erro ao calcular as emissões. Por favor, tente novamente.",
        );
        UI.hideLoading(submitButton);
      }
    }, 1500);
  }
});
