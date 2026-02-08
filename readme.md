# 🌿 Calculadora de Emissão de CO₂

Projeto web simples que calcula a emissão de CO₂ de uma viagem com base na distância percorrida e no meio de transporte escolhido. Além disso, compara diferentes modais e estima a quantidade e o custo de créditos de carbono para compensação.

## 🚀 Funcionalidades

- Seleção de **origem** e **destino** com preenchimento automático
- Cálculo automático da **distância** entre cidades cadastradas
- Opção de **inserir distância manualmente**
- Cálculo de emissão de CO₂ por meio de transporte:
  - 🚲 Bicicleta
  - 🚗 Carro
  - 🚌 Ônibus
  - 🚚 Caminhão

- Comparação visual entre os meios de transporte
- Estimativa de **créditos de carbono** necessários para compensação
- Interface responsiva e amigável

## 🛠️ Tecnologias Utilizadas

- **HTML5**
- **CSS3** (layout responsivo e moderno)
- **JavaScript (Vanilla JS)**

## 📁 Estrutura do Projeto

```text
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── calculator.js
│   ├── config.js
│   ├── routes-data.js
│   └── ui.js
```

## ▶️ Como Executar o Projeto

1. Clone ou baixe este repositório
2. Abra o arquivo `index.html` em qualquer navegador moderno
3. Preencha os dados da viagem e clique em **Calcular Emissão**

> 💡 Não é necessário servidor ou instalação de dependências.

## 📊 Fonte dos Dados

- As distâncias entre cidades são simuladas e armazenadas localmente no arquivo `routes-data.js`
- Os fatores de emissão são valores aproximados para fins educacionais

## ⚠️ Observações

- Projeto com fins **didáticos/demonstrativos**
- O cálculo de créditos de carbono e valores não representa uma transação real

## 🌱 Próximas Melhorias (Sugestões)

- Integração com API de mapas (Google Maps / OpenStreetMap)
- Gráficos interativos
- Cadastro de novos meios de transporte
- Salvamento do histórico de viagens

## 👨‍💻 Autor

Projeto desenvolvido para fins educacionais.

---
