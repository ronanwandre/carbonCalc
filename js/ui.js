const UI = {
  formatNumber: function (number, decimals = 2) {
    return number.toLocaleString("pt-BR", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  },

  formatCurrency: function (value) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  },

  showElement: function (elementId) {
    const element = document.getElementById(elementId);
    if (element) {
      element.classList.remove("hidden");
    }
  },

  hideElement: function (elementId) {
    const element = document.getElementById(elementId);
    if (element) {
      element.classList.add("hidden");
    }
  },

  scrollToElement: function (elementId) {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  },

  renderResults: function (data) {
    const modeInfo = CONFIG.TRANSPORT_MODES[data.mode];

    let html = `
      <h2 class="section-title">📊 Resultado da Análise</h2>
      <div class="results__grid">
        <div class="results__card">
          <div class="results__card-icon">🗺️</div>
          <div class="results__card-label">Rota</div>
          <div class="results__card-value">${data.origin} → ${data.destination}</div>
        </div>

        <div class="results__card">
          <div class="results__card-icon">📏</div>
          <div class="results__card-label">Distância</div>
          <div class="results__card-value">${this.formatNumber(data.distance, 0)} km</div>
        </div>

        <div class="results__card results__card--highlight">
          <div class="results__card-icon">🌿</div>
          <div class="results__card-label">Emissão de CO₂</div>
          <div class="results__card-value">${this.formatNumber(data.emission)} kg</div>
        </div>

        <div class="results__card">
          <div class="results__card-icon">${modeInfo.icon}</div>
          <div class="results__card-label">Meio de Transporte</div>
          <div class="results__card-value">${modeInfo.label}</div>
        </div>
    `;

    if (data.mode !== "car" && data.savings) {
      html += `
        <div class="results__card results__card--success">
          <div class="results__card-icon">💚</div>
          <div class="results__card-label">Economia vs Carro</div>
          <div class="results__card-value">${this.formatNumber(data.savings.savedKg)} kg</div>
          <div class="results__card-subtitle">${this.formatNumber(data.savings.percentage, 1)}% menos emissão</div>
        </div>
      `;
    }

    html += `</div>`;
    return html;
  },

  renderComparison: function (modesArray, selectedMode) {
    const maxEmission = Math.max(...modesArray.map((m) => m.emission));

    let html = `
      <h2 class="section-title">🔍 Comparação entre Transportes</h2>
      <div class="comparison__container">
    `;

    modesArray.forEach((modeData) => {
      const modeInfo = CONFIG.TRANSPORT_MODES[modeData.mode];
      const isSelected = modeData.mode === selectedMode;
      const barWidth =
        maxEmission > 0 ? (modeData.emission / maxEmission) * 100 : 0;

      let barColor;
      if (modeData.percentageVsCar <= 25) barColor = "#10b981";
      else if (modeData.percentageVsCar <= 75) barColor = "#f59e0b";
      else if (modeData.percentageVsCar <= 100) barColor = "#fb923c";
      else barColor = "#ef4444";

      html += `
        <div class="comparison__item ${isSelected ? "comparison__item--selected" : ""}">
          <div class="comparison__header">
            <div class="comparison__mode">
              <span class="comparison__icon">${modeInfo.icon}</span>
              <span class="comparison__label">${modeInfo.label}</span>
            </div>
            ${isSelected ? '<span class="comparison__badge">Selecionado</span>' : ""}
          </div>

          <div class="comparison__stats">
            <div class="comparison__stat">
              <span class="comparison__stat-label">Emissão</span>
              <span class="comparison__stat-value">${this.formatNumber(modeData.emission)} kg CO₂</span>
            </div>
            <div class="comparison__stat">
              <span class="comparison__stat-label">vs Carro</span>
              <span class="comparison__stat-value">${this.formatNumber(modeData.percentageVsCar, 0)}%</span>
            </div>
          </div>

          <div class="comparison__bar-container">
            <div class="comparison__bar" style="width: ${barWidth}%; background-color: ${barColor};"></div>
          </div>
        </div>
      `;
    });

    html += `
      </div>
      <div class="comparison__tip">
        <strong>💡 Dica:</strong> Optar por transportes com menor emissão de CO₂ ajuda a reduzir 
        seu impacto ambiental e contribui para um planeta mais sustentável!
      </div>
    `;

    return html;
  },

  renderCarbonCredits: function (creditsData) {
    return `
      <h2 class="section-title">🌳 Compensação de Carbono</h2>

      <div class="carbon-credits__grid">
        <div class="carbon-credits__card">
          <div class="carbon-credits__card-header">
            <span class="carbon-credits__icon">📜</span>
            <h3 class="carbon-credits__card-title">Créditos Necessários</h3>
          </div>
          <div class="carbon-credits__card-body">
            <div class="carbon-credits__value">${this.formatNumber(creditsData.credits, 4)}</div>
            <div class="carbon-credits__helper">1 crédito = 1.000 kg CO₂</div>
          </div>
        </div>

        <div class="carbon-credits__card">
          <div class="carbon-credits__card-header">
            <span class="carbon-credits__icon">💰</span>
            <h3 class="carbon-credits__card-title">Valor Estimado</h3>
          </div>
          <div class="carbon-credits__card-body">
            <div class="carbon-credits__value">${this.formatCurrency(creditsData.price.average)}</div>
            <div class="carbon-credits__helper">
              Faixa: ${this.formatCurrency(creditsData.price.min)} - ${this.formatCurrency(creditsData.price.max)}
            </div>
          </div>
        </div>
      </div>

      <div class="carbon-credits__info">
        <h4 class="carbon-credits__info-title">ℹ️ O que são Créditos de Carbono?</h4>
        <p class="carbon-credits__info-text">
          Créditos de carbono são certificados que representam a redução de uma tonelada (1.000 kg) 
          de CO₂ da atmosfera. Ao comprar créditos, você apoia projetos ambientais que compensam 
          suas emissões, como reflorestamento e energia renovável.
        </p>
      </div>

      <div class="carbon-credits__action">
        <button class="carbon-credits__button" type="button">🛒 Compensar Emissões</button>
        <p class="carbon-credits__disclaimer">
          * Este é um projeto demonstrativo. O botão não realiza transações reais.
        </p>
      </div>
    `;
  },

  showLoading: function (buttonElement) {
    buttonElement.dataset.originalText = buttonElement.innerHTML;
    buttonElement.disabled = true;
    buttonElement.innerHTML = '<span class="spinner"></span> Calculando...';
  },

  hideLoading: function (buttonElement) {
    buttonElement.disabled = false;
    buttonElement.innerHTML =
      buttonElement.dataset.originalText || "Calcular Emissão";
  },
};
