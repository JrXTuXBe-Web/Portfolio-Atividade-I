const formulario = document.querySelector('#meu-formulario');

function validarFormulario(event) {
    event.preventDefault();

    const nome = document.querySelector('#nome').value;
    const email = document.querySelector('#email').value;
    const msg = document.querySelector('#msg').value;

    if (nome === "" || email === "" || msg === "") {
        alert("Por favor, preencha todos os campos antes e enviar.");
    } else {
        alert(`Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`);
        formulario.reset();
    }
}

formulario.addEventListener('submit', validarFormulario);

const btnTema = document.querySelector('#btn-tema');
const body = document.body;

function alternarTema() {
    body.classList.toggle('dark-theme');

    if (body.classList.contains('dark-theme')) {
        btnTema.innerText = "Claro";
    } else {
        btnTema.innerText = "Escuro";
    }    
}
btnTema.addEventListener('click', alternarTema);

const   meusProjetos = [
    {
        titulo: "Projeto 01 - E-commerce",
        descrição: "Uma loja virtual feita com HTML, CSS e JavaScript.",
        link: "https://github.com/JrXTuXBe-Web"
    },
    {
        titulo: "Projeto 02 - Portfólio",
        descrição: "Meu portfólio de apresentação feito com tecnologias modernas.",
        link: "https://github.com/JrXTuXBe-Web"
    }

];

function renderizarProjetos() {
    const container = document.querySelector('.projetos-container');

    container.innerHTML = "";

    meusProjetos.forEach(projeto => {
        const cardHTML = `
        <article class="card-projeto">
            <h3>${projeto.titulo}</h3>
            <p>${projeto.descricao}</p>
            <a href="${projeto.link}" target="_blank"> Ver no GitHUb</a>
        </article>
        `;    
        container.innerHTML += cardHTML;
    });
}

renderizarProjetos();