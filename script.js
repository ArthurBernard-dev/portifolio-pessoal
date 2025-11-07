const dark = document.getElementById('dark');
const body = document.body;

const salvar = localStorage.getItem('salvo');

if (salvar === 'dark') {
    body.classList.add('dark');
    dark.checked = true; 
}
dark.addEventListener('click', () => {
    body.classList.toggle('dark');
    if (body.classList.contains('dark')) {
        localStorage.setItem('salvo', 'dark');
    } else {
        localStorage.setItem('salvo', 'light');
    }
});


const modal = document.getElementById("iModal");
const modalConteudo = document.querySelector(".modal-conteudo");
const modalTitulo = modalConteudo.querySelector("h2");
const modalTexto = document.getElementById("modal-text");
const body2 = document.body;


const habilidades = {
    
    1: {
        titulo: "Microsoft Excel",
        descricao: "Dominio em planilhas eletrônicas, análise de dados, fórmulas complexas (PROCV, SOMASES, etc.), tabelas dinâmicas e criação de gráficos para visualização de informações."
    },
    2: {
        titulo: "JavaScript (JS)",
        descricao: "Experiência em desenvolvimento Front-end interativo, manipulação de DOM, requisições assíncronas (Fetch/Axios) e conhecimento de ES6+."
    },
    3: {
        titulo: "Linux",
        descricao: "Familiaridade com o sistema operacional Linux, comandos básicos de terminal (CLI), navegação de arquivos, gestão de processos e scripts simples."
    },
    4: {
        titulo: "C#",
        descricao: "Conhecimento da linguagem C# e do framework .NET. Experiência em desenvolvimento de aplicações back-end, lógica de programação orientada a objetos (POO) e estruturas de dados."
    },
    5: {
        titulo: "HTML5",
        descricao: "Sólido conhecimento em HyperText Markup Language (HTML5) para estruturação semântica de páginas web, acessibilidade e SEO."
    },
    6: {
        titulo: "Figma",
        descricao: "Habilidade na ferramenta Figma para prototipagem de interfaces de usuário (UI/UX), design systems, criação de wireframes e colaboração em projetos de design."
    },
    7: {
        titulo: "CSS3",
        descricao: "Proficiência em Cascading Style Sheets (CSS3) para estilização responsiva (Media Queries), flexbox, grid layout e animações, garantindo uma boa experiência visual."
    },
    8: {
        titulo: "MySQL",
        descricao: "Experiência com banco de dados relacional MySQL. Habilidade em escrita e otimização de consultas SQL (CRUD), modelagem de dados e administração básica de banco de dados."
    }
};


function AbrirModal(cardNumber) {
    const habilidade = habilidades[cardNumber];

    if (habilidade) {
        modalTitulo.innerHTML = `Detalhes de ${habilidade.titulo}`;
        modalTexto.textContent = habilidade.descricao;
        modal.style.display = "block";
        body2.style.overflow = "hidden"; 
    }
}


function FecharModal() {
    modal.style.display = "none";
    body2.style.overflow = "auto"; 
}


window.onclick = function(event) {
    if (event.target == modal) {
        FecharModal();
    }
}