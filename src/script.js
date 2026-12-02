let oficinas = [
  {
    id: 1,
    nome: "Introdução à impressão 3D",
    categoria: "Tecnologia",
    vagas: 12,
    data: "2026-12-08",
    turno: "Manhã",
    cargaHoraria: 4,
    descricao: "Prepare um modelo simples para impressão.",
  },
  {
    id: 2,
    nome: "Prototipagem de interfaces",
    categoria: "Design",
    vagas: 18,
    data: "2026-12-10",
    turno: "Noite",
    cargaHoraria: 3,
    descricao: "Esboce as telas de um aplicativo.",
  },
];


function cadastrarObjeto() {
  var nome = document.getElementById("nome").value;
  var categoria = document.getElementById("categoria").value;
  var vagas = document.getElementById("vagas").value;
  var data = document.getElementById("data").value;
  var turno = document.getElementById("turno").value;
  var cargaHoraria = document.getElementById("carga-horaria").value;
  var descricao = document.getElementById("descricao").value;

  if (!nome || !categoria || !vagas || !data || !turno || !cargaHoraria || !descricao) {
    alert("Preencha tudo!!!")
    return;
  }

  var novaOficina = {
    nome: nome,
    categoria: categoria,
    vagas: vagas,
    data: data,
    turno: turno,
    cargaHoraria: cargaHoraria,
    descricao: descricao
  }

  oficinas.push(novaOficina);

  mostrar();

  document.getElementById("nome").value = "";
  document.getElementById("categoria").value = "";
  document.getElementById("vagas").value = "";
  document.getElementById("data").value = "";
  document.getElementById("turno").value = "";
  document.getElementById("carga-horaria").value = "";
  document.getElementById("descricao").value = "";
}

function mostrar() {
  const lista = document.getElementById("lista-oficinas");
  lista.innerHTML = "";

  for (var i = 0; i < oficinas.length; i++) {
    lista.innerHTML += `
          <div class="card-produto">
              <div>${oficinas[i].categoria}</div>
              <div>${oficinas[i].nome}</div>
              <div>${oficinas[i].data}</div>
              <div>${oficinas[i].turno}</div>
              <div>${oficinas[i].cargaHoraria}</div>
              <div>${oficinas[i].vagas}</div>
              <div>${oficinas[i].descricao}</div>
          </div>
      `;
  }
}

function deletar(nome) {
  var desejaDeletar = confirm("Deseja apagar?");
  if (desejaDeletar === false) {
    return;
  }

  oficinas = oficinas.filter((oficina) => oficina.nome !== nome);
  mostrar();
}
