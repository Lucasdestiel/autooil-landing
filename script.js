const dadosVeiculos = {
  Volkswagen: ["Gol", "Voyage", "Polo", "Fox", "Jetta"],
  Fiat: ["Uno", "Palio", "Argo", "Toro", "Strada"],
  Chevrolet: ["Onix", "Prisma", "Corsa", "Cruze", "S10"],
  Ford: ["Ka", "Fiesta", "Focus", "EcoSport", "Ranger"],
  Toyota: ["Corolla", "Etios", "Hilux", "Yaris", "SW4"],
  Honda: ["Civic", "Fit", "HR-V", "City", "CR-V"]
};

//modelos
document.getElementById("marca").addEventListener("change", function () {
  const marca = this.value;
  const modeloSelect = document.getElementById("modelo");

  modeloSelect.innerHTML = '<option value="">Modelo</option>';

  if (dadosVeiculos[marca]) {
    dadosVeiculos[marca].forEach(modelo => {
      const opt = document.createElement("option");
      opt.value = modelo;
      opt.textContent = modelo;
      modeloSelect.appendChild(opt);
    });
  }
});

// recomendação
function consultar() {
  const marca = document.getElementById("marca").value;
  const modelo = document.getElementById("modelo").value;
  const resultado = document.getElementById("resultado");

  if (!marca || !modelo) {
    resultado.innerText = "Selecione marca e modelo para ver a recomendação.";
    return;
  }

  let recomendacao = "";

  // lógica simples)
  const carrosModernos = ["Polo", "Jetta", "Corolla", "Civic", "HR-V", "Cruze", "Onix"];
  const carrosAntigos = ["Gol", "Uno", "Corsa", "Palio", "Ka", "Fiesta"];

  if (carrosModernos.includes(modelo)) {
    recomendacao = "Recomendação: Óleo SINTÉTICO 5W30 (alta proteção e desempenho)";
  } else if (carrosAntigos.includes(modelo)) {
    recomendacao = "Recomendação: Óleo SEMISSINTÉTICO 10W40 (melhor custo-benefício)";
  } else {
    recomendacao = "Recomendação: Consulte um especialista para o melhor óleo";
  }

  resultado.innerText = recomendacao;
}