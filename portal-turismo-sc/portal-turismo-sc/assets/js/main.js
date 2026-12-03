// Dados detalhados dos 8 destinos turísticos de Santa Catarina
const DESTINOS_SC = {
  "praia-do-rosa": {
    nome: "Praia do Rosa",
    cidade: "Imbituba • Santa Catarina",
    imagem: "assets/img/praia-do-rosa.jpg",
    epoca: "Dezembro a março para sol e banho de mar; julho a novembro para observação de baleias-francas.",
    valor: "Acesso gratuito às praias e trilhas (estacionamentos locais cobram entre R$ 20 e R$ 40 na alta temporada).",
    historia: "Antiga vila de pescadores artesanais descoberta por surfistas nos anos 1970, a Praia do Rosa integra o clube das Baías Mais Belas do Mundo e é referência nacional em turismo sustentável.",
    atracoes: [
      "Trilhas ecológicas até a Praia Vermelha e Praia do Ouvidor",
      "Observação de baleias-francas direto dos costões",
      "Prática de surfe, stand-up paddle na Lagoa do Meio e gastronomia local"
    ]
  },
  "beto-carrero": {
    nome: "Beto Carrero World",
    cidade: "Penha • Santa Catarina",
    imagem: "assets/img/beto-carrero.jpg",
    epoca: "O ano todo; primavera e outono oferecem filas menores e clima agradável.",
    valor: "Passaporte diário médio entre R$ 130 e R$ 250 por pessoa (varia conforme temporada e compra antecipada).",
    historia: "Inaugurado em dezembro de 1991 pelo empresário e artista João Batista Sérgio Murad, o parque cresceu e se consolidou como o maior parque temático da América Latina.",
    atracoes: [
      "Montanhas-russas radicais como FireWhip e Star Mountain",
      "Espetáculos ao vivo como Hot Wheels Epic Show e Acqua",
      "Áreas temáticas licenciadas e passeio de trem pela Vila Germânica"
    ]
  },
  "serra-rio-do-rastro": {
    nome: "Serra do Rio do Rastro",
    cidade: "Bom Jardim da Serra • Santa Catarina",
    imagem: "assets/img/serra-rio-do-rastro.jpg",
    epoca: "Maio a agosto para aproveitar o frio serrano e possível geada; o ano todo em dias de céu aberto.",
    valor: "Trânsito pela rodovia SC-390 e acesso ao mirante principal são gratuitos (atrações privadas vizinhas cobram a partir de R$ 40).",
    historia: "Ligando o litoral sul ao planalto serrano desde o início do século XX como rota de tropeiros, a estrada ganhou fama internacional pelas 284 curvas fechadas entre cânions da Serra Geral.",
    atracoes: [
      "Mirante da Serra do Rio do Rastro a mais de 1.400 metros de altitude",
      "Iluminação cênica noturna das curvas da rodovia SC-390",
      "Passeios pelos cânions da Ronda e degustação em vinícolas de altitude"
    ]
  },
  "balneario-camboriu": {
    nome: "Balneário Camboriú",
    cidade: "Balneário Camboriú • Santa Catarina",
    imagem: "assets/img/balneario-camboriu.jpg",
    epoca: "Dezembro a março para aproveitar o verão; abril a novembro para passeios urbanos e parques com menos movimento.",
    valor: "Praias gratuitas; Parque Unipraias cerca de R$ 70 e Roda-Gigante FG Big Wheel cerca de R$ 60.",
    historia: "Emancipada de Camboriú em 1964, a cidade viveu rápida verticalização e hoje é um dos principais polos turísticos do Sul do Brasil, unindo infraestrutura moderna e natureza.",
    atracoes: [
      "Bondinhos aéreos do Parque Unipraias ligando a Barra Sul à Praia de Laranjeiras",
      "Roda-gigante FG Big Wheel no Pontal Norte e molhe da Barra Sul",
      "Passeio pelo Deck do Pontal Norte e Praias Agrestes na Rodovia Interpraias"
    ]
  },
  "florianopolis": {
    nome: "Lagoa da Conceição",
    cidade: "Florianópolis • Santa Catarina",
    imagem: "assets/img/florianopolis.jpg",
    epoca: "Outubro a abril para praias e esportes aquáticos; o ano inteiro para gastronomia e turismo cultural.",
    valor: "Acesso gratuito à orla e dunas (passeio de barco pela Costa da Lagoa custa cerca de R$ 35 ida e volta).",
    historia: "Colonizada por imigrantes açorianos no século XVIII, a região da Lagoa da Conceição preserva tradições como as rendeiras de bilro ao lado de uma vibrante cena esportiva e cultural.",
    atracoes: [
      "Dunas da Joaquina para prática de sandboard",
      "Travessia de barco até os restaurantes típicos da Costa da Lagoa",
      "Mirante da Lagoa, Avenida das Rendeiras e Praia Mole"
    ]
  },
  "urubici": {
    nome: "Morro da Igreja",
    cidade: "Urubici • Santa Catarina",
    imagem: "assets/img/urubici.jpg",
    epoca: "Maio a agosto para clima frio e mar de nuvens; primavera e verão para trilhas e cachoeiras.",
    valor: "Visita ao Morro da Igreja é gratuita mediante agendamento prévio no ICMBio; parques e cascatas próximos cobram entre R$ 30 e R$ 60.",
    historia: "Localizado dentro do Parque Nacional de São Joaquim, o Morro da Igreja atinge 1.822 metros de altitude e registrou a menor temperatura oficial do Brasil em 1996.",
    atracoes: [
      "Mirante natural com vista frontal da famosa Pedra Furada",
      "Cascata Véu de Noiva e Cascata do Avencal",
      "Inscrições rupestres milenares e Serra do Corvo Branco nas proximidades"
    ]
  },
  "pomerode": {
    nome: "Rota Enxaimel",
    cidade: "Pomerode • Santa Catarina",
    imagem: "assets/img/pomerode.jpg",
    epoca: "O ano inteiro; destaque para janeiro (Festa Pomerana) e março/abril (Osterfest).",
    valor: "Passeio pela rota é gratuito; entrada em museus, zoológico e parques temáticos varia de R$ 20 a R$ 80.",
    historia: "Fundada por imigrantes vindos da Pomerânia em meados do século XIX, Pomerode reúne a maior concentração de casas em técnica enxaimel fora da Alemanha, reconhecida pela ONU Turismo.",
    atracoes: [
      "Casas históricas em técnica enxaimel ao longo do bairro Testo Alto",
      "Vila Encantada, Alles Park e Zoológico de Pomerode",
      "Cervejarias artesanais, confeitarias alemãs e fábricas de chocolate"
    ]
  },
  "bombinhas": {
    nome: "Praia de Bombinhas",
    cidade: "Bombinhas • Santa Catarina",
    imagem: "assets/img/bombinhas.jpg",
    epoca: "Novembro a abril para banho de mar e mergulho com maior visibilidade na água.",
    valor: "Acesso gratuito às praias; o município cobra Taxa de Preservação Ambiental (TPA) sazonal por veículo entre novembro e abril (a partir de ~R$ 38 para carros).",
    historia: "Península formada por mais de 30 praias de águas límpidas, Bombinhas tem raízes na pesca artesanal da tainha e tornou-se a Capital do Mergulho Ecológico em Santa Catarina.",
    atracoes: [
      "Mergulho autônomo e snorkeling na Praia da Sepultura e Ilha do Arvoredo",
      "Mirante Eco 360º com vista panorâmica de toda a península",
      "Praias de Quatro Ilhas, Mariscal e Reserva Biológica Marinha"
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Preenchimento dinâmico do Modal de Informações do Destino
  const modalDestinoEl = document.getElementById("modalDestino");
  let destinoAtualSelecionado = "Praia do Rosa";

  if (modalDestinoEl) {
    modalDestinoEl.addEventListener("show.bs.modal", (event) => {
      const triggerButton = event.relatedTarget;
      const chave = triggerButton?.getAttribute("data-destino");
      const info = DESTINOS_SC[chave];

      if (!info) return;

      destinoAtualSelecionado = info.nome;
      document.getElementById("modalDestinoTitulo").textContent = info.nome;
      document.getElementById("modalDestinoCidade").textContent = info.cidade;

      const imgEl = document.getElementById("modalDestinoImagem");
      imgEl.src = info.imagem;
      imgEl.alt = `Foto ampliada de ${info.nome}`;

      document.getElementById("modalDestinoEpoca").textContent = info.epoca;
      document.getElementById("modalDestinoValor").textContent = info.valor;
      document.getElementById("modalDestinoHistoria").textContent = info.historia;

      const atracoesList = document.getElementById("modalDestinoAtracoes");
      atracoesList.innerHTML = info.atracoes
        .map(
          (item) =>
            `<li class="list-group-item px-0"><i class="bi bi-check2-circle text-success me-2"></i>${item}</li>`
        )
        .join("");
    });
  }

  // Botão dentro do modal de informações que abre o modal de contato já com o destino preenchido
  const btnInteresse = document.getElementById("btnInteresseDestino");
  if (btnInteresse) {
    btnInteresse.addEventListener("click", () => {
      const modalInfoInstance = bootstrap.Modal.getInstance(modalDestinoEl);
      modalInfoInstance?.hide();

      const selectDestino = document.getElementById("contatoDestino");
      if (selectDestino) {
        selectDestino.value = destinoAtualSelecionado;
      }

      const modalContatoInstance = new bootstrap.Modal(document.getElementById("modalContato"));
      modalContatoInstance.show();
    });
  }

  // 2. Filtro de categoria para os Cards dos Destinos
  const filterButtons = document.querySelectorAll(".filter-btn");
  const destinoItems = document.querySelectorAll(".destino-item");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filtro = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        b.classList.remove("btn-sc-primary", "active");
        b.classList.add("btn-outline-secondary");
      });
      btn.classList.remove("btn-outline-secondary");
      btn.classList.add("btn-sc-primary", "active");

      destinoItems.forEach((cardCol) => {
        const categoria = cardCol.getAttribute("data-category");
        const mostrar = filtro === "todos" || categoria === filtro;
        cardCol.classList.toggle("d-none", !mostrar);
      });
    });
  });

  // 3. Validação e envio do Formulário do Modal de Contato
  const formContato = document.getElementById("formContato");
  const alertaContato = document.getElementById("alertaContato");

  if (formContato) {
    formContato.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!formContato.checkValidity()) {
        formContato.classList.add("was-validated");
        return;
      }

      const modalContatoEl = document.getElementById("modalContato");
      const modalContatoInstance = bootstrap.Modal.getInstance(modalContatoEl);
      modalContatoInstance?.hide();

      formContato.reset();
      formContato.classList.remove("was-validated");

      if (alertaContato) {
        alertaContato.classList.remove("d-none");
        alertaContato.classList.add("show");
      }
    });
  }
});

function fecharAlertaContato() {
  const alertaContato = document.getElementById("alertaContato");
  if (alertaContato) {
    alertaContato.classList.remove("show");
    alertaContato.classList.add("d-none");
  }
}
