const CONFIG = {
  EMISSION_FACTORS: {
    bicycle: 0,
    car: 0.12,
    bus: 0.089,
    truck: 0.96,
  },

  TRANSPORT_MODES: {
    bicycle: {
      label: "Bicicleta",
      icon: "🚲",
      color: "#10b981",
    },
    car: {
      label: "Carro",
      icon: "🚗",
      color: "#3b82f6",
    },
    bus: {
      label: "Ônibus",
      icon: "🚌",
      color: "#f59e0b",
    },
    truck: {
      label: "Caminhão",
      icon: "🚚",
      color: "#ef4444",
    },
  },

  CARBON_CREDIT: {
    KG_PER_CREDIT: 1000,
    PRICE_MIN_BRL: 50,
    PRICE_MAX_BRL: 150,
  },

  populateDatalist: function () {
    const cities = RoutesDB.getAllCities();
    const datalist = document.getElementById("cities-list");

    cities.forEach((city) => {
      const option = document.createElement("option");
      option.value = city;
      datalist.appendChild(option);
    });
  },

  setupDistanceAutofill: function () {
    const originInput = document.getElementById("origin");
    const destinationInput = document.getElementById("destination");
    const distanceInput = document.getElementById("distance");
    const manualCheckbox = document.getElementById("manual-distance");
    const helperText = distanceInput.nextElementSibling;

    const tryFindDistance = () => {
      const origin = originInput.value.trim();
      const destination = destinationInput.value.trim();

      if (origin && destination) {
        const distance = RoutesDB.findDistance(origin, destination);

        if (distance !== null) {
          distanceInput.value = distance;
          distanceInput.readOnly = true;
          helperText.textContent = "✓ Distância encontrada automaticamente";
          helperText.style.color = "#10b981";
        } else {
          distanceInput.value = "";
          helperText.textContent =
            "Rota não encontrada. Por favor, marque a opção para inserir manualmente.";
          helperText.style.color = "#ef4444";
        }
      }
    };

    originInput.addEventListener("change", tryFindDistance);
    destinationInput.addEventListener("change", tryFindDistance);

    manualCheckbox.addEventListener("change", function () {
      if (this.checked) {
        distanceInput.readOnly = false;
        distanceInput.focus();
        helperText.textContent = "Insira a distância manualmente";
        helperText.style.color = "#6b7280";
      } else {
        helperText.textContent = "A distância será preenchida automaticamente";
        helperText.style.color = "#6b7280";
        tryFindDistance();
      }
    });
  },
};
