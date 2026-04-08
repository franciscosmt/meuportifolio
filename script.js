const projetos = [
    {
        nome: "Sistema Escolar",
        descrição: "Gerenciamento de Alunos, professores e disciplinas.",
        link: "#"
    },
    {
        nome: "Sistema Escolar",
        descrição: "Gerenciamento de Alunos, professores e disciplinas.",
        link: "#"
    },
    {
        nome: "Sistema Escolar",
        descrição: "Gerenciamento de Alunos, professores e disciplinas.",
        link: "#"
    },
];

const lista = document.getElementById("lista-projetos");

projetos.forEach(projeto => {
    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML =
    <h3>${projeto.nome}</h3>
    <p>${projeto.descrição}</p>
    <a href="${projeto.link}" target="_blank">Ver projeto</a>
    ;
    lista.appendChild(card);

});