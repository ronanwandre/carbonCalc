const RoutesDB = {
  routes: [
    {
      origin: "São Paulo, SP",
      destination: "Rio de Janeiro, RJ",
      distanceKm: 430,
    },
    {
      origin: "São Paulo, SP",
      destination: "Belo Horizonte, MG",
      distanceKm: 586,
    },
    {
      origin: "Rio de Janeiro, RJ",
      destination: "Belo Horizonte, MG",
      distanceKm: 434,
    },
    { origin: "São Paulo, SP", destination: "Vitória, ES", distanceKm: 882 },
    {
      origin: "Rio de Janeiro, RJ",
      destination: "Vitória, ES",
      distanceKm: 521,
    },
    { origin: "São Paulo, SP", destination: "Campinas, SP", distanceKm: 95 },
    { origin: "São Paulo, SP", destination: "Santos, SP", distanceKm: 72 },
    {
      origin: "São Paulo, SP",
      destination: "Ribeirão Preto, SP",
      distanceKm: 313,
    },
    { origin: "São Paulo, SP", destination: "Sorocaba, SP", distanceKm: 87 },
    {
      origin: "Rio de Janeiro, RJ",
      destination: "Niterói, RJ",
      distanceKm: 13,
    },
    {
      origin: "Rio de Janeiro, RJ",
      destination: "Petrópolis, RJ",
      distanceKm: 68,
    },
    {
      origin: "Belo Horizonte, MG",
      destination: "Ouro Preto, MG",
      distanceKm: 100,
    },
    {
      origin: "Belo Horizonte, MG",
      destination: "Uberlândia, MG",
      distanceKm: 543,
    },
    { origin: "São Paulo, SP", destination: "Brasília, DF", distanceKm: 1015 },
    {
      origin: "Rio de Janeiro, RJ",
      destination: "Brasília, DF",
      distanceKm: 1148,
    },
    {
      origin: "Belo Horizonte, MG",
      destination: "Brasília, DF",
      distanceKm: 716,
    },
    { origin: "Goiânia, GO", destination: "Brasília, DF", distanceKm: 209 },
    {
      origin: "Curitiba, PR",
      destination: "Florianópolis, SC",
      distanceKm: 300,
    },
    {
      origin: "Curitiba, PR",
      destination: "Porto Alegre, RS",
      distanceKm: 711,
    },
    {
      origin: "Florianópolis, SC",
      destination: "Porto Alegre, RS",
      distanceKm: 476,
    },
    { origin: "São Paulo, SP", destination: "Curitiba, PR", distanceKm: 408 },
    {
      origin: "Curitiba, PR",
      destination: "Foz do Iguaçu, PR",
      distanceKm: 637,
    },
    {
      origin: "Porto Alegre, RS",
      destination: "Caxias do Sul, RS",
      distanceKm: 129,
    },
    { origin: "Salvador, BA", destination: "Recife, PE", distanceKm: 839 },
    { origin: "Salvador, BA", destination: "Fortaleza, CE", distanceKm: 1389 },
    { origin: "Recife, PE", destination: "Fortaleza, CE", distanceKm: 800 },
    { origin: "Recife, PE", destination: "Natal, RN", distanceKm: 286 },
    { origin: "Fortaleza, CE", destination: "Natal, RN", distanceKm: 537 },
    { origin: "Salvador, BA", destination: "Aracaju, SE", distanceKm: 356 },
    { origin: "Recife, PE", destination: "Maceió, AL", distanceKm: 285 },
    { origin: "Salvador, BA", destination: "São Luís, MA", distanceKm: 1597 },
    {
      origin: "Salvador, BA",
      destination: "Belo Horizonte, MG",
      distanceKm: 1372,
    },
    {
      origin: "Salvador, BA",
      destination: "Rio de Janeiro, RJ",
      distanceKm: 1649,
    },
    { origin: "Salvador, BA", destination: "São Paulo, SP", distanceKm: 1962 },
    { origin: "Brasília, DF", destination: "Palmas, TO", distanceKm: 973 },
    { origin: "Brasília, DF", destination: "Belém, PA", distanceKm: 2120 },
    { origin: "Belém, PA", destination: "Manaus, AM", distanceKm: 1294 },
    { origin: "Belém, PA", destination: "São Luís, MA", distanceKm: 806 },
    { origin: "Brasília, DF", destination: "Cuiabá, MT", distanceKm: 1133 },
    { origin: "Goiânia, GO", destination: "Cuiabá, MT", distanceKm: 934 },
    { origin: "Campo Grande, MS", destination: "Cuiabá, MT", distanceKm: 694 },
  ],

  getAllCities: function () {
    const citiesSet = new Set();

    this.routes.forEach((route) => {
      citiesSet.add(route.origin);
      citiesSet.add(route.destination);
    });

    return Array.from(citiesSet).sort();
  },

  findDistance: function (origin, destination) {
    const normalizedOrigin = origin.trim().toLowerCase();
    const normalizedDestination = destination.trim().toLowerCase();

    const route = this.routes.find((r) => {
      const routeOrigin = r.origin.toLowerCase();
      const routeDestination = r.destination.toLowerCase();

      return (
        (routeOrigin === normalizedOrigin &&
          routeDestination === normalizedDestination) ||
        (routeOrigin === normalizedDestination &&
          routeDestination === normalizedOrigin)
      );
    });

    return route ? route.distanceKm : null;
  },
};
