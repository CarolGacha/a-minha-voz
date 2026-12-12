
const categorias = {
    "😊 Emoções": [
        { simbolo: "😊", texto: "Estou feliz" },
        { simbolo: "😢", texto: "Estou triste" },
        { simbolo: "😟", texto: "Estou ansiosa" },
        { simbolo: "😠", texto: "Estou frustrada" },
        { simbolo: "😐", texto: "Não sei como me sinto" }
    ],

    "🧩 Necessidades": [
        { simbolo: "💧", texto: "Tenho sede" },
        { simbolo: "🍽️", texto: "Tenho fome" },
        { simbolo: "🚻", texto: "Preciso de ir à casa de banho" },
        { simbolo: "🛏️", texto: "Quero descansar" },
        { simbolo: "🧥", texto: "Tenho frio" }
    ],

    "💬 Comunicação": [
        { simbolo: "🔇", texto: "Não consigo falar neste momento" },
        { simbolo: "⏳", texto: "Preciso de mais tempo" },
        { simbolo: "🔁", texto: "Podes repetir?" },
        { simbolo: "❓", texto: "Não percebi" },
        { simbolo: "🫂", texto: "Preciso de ajuda" }
    ],

    "⚡ Respostas": [
        { simbolo: "✅", texto: "Sim" },
        { simbolo: "❌", texto: "Não" },
        { simbolo: "🤔", texto: "Talvez" },
        { simbolo: "🙏", texto: "Por favor" },
        { simbolo: "❤️", texto: "Obrigado/a" }
    ]
};

let frase = [];

const areaFrase = document.getElementById("frase-construida");
const areaCategorias = document.getElementById("botoes-categorias");
const areaSimbolos = document.getElementById("simbolos");

function mostrarCategorias() {
    areaCategorias.innerHTML = "";

    Object.keys(categorias).forEach(categoria => {
        const botao = document.createElement("button");

        botao.textContent = categoria;

        botao.addEventListener("click", () => {
            mostrarSimbolos(categoria);
        });

        areaCategorias.appendChild(botao);
    });
}

function mostrarSimbolos(categoria) {
    areaSimbolos.innerHTML = "";

    categorias[categoria].forEach(item => {
        const botao = document.createElement("button");

        botao.textContent = `${item.simbolo} ${item.texto}`;

        botao.setAttribute("aria-label", item.texto);

        botao.addEventListener("click", () => {
            frase.push(item.texto);
            atualizarFrase();
        });

        areaSimbolos.appendChild(botao);
    });
}

function atualizarFrase() {
    if (frase.length === 0) {
        areaFrase.textContent = "Toca nos símbolos para construir uma frase.";
    } else {
        areaFrase.textContent = frase.join(" ");
    }
}

document.getElementById("apagar").addEventListener("click", () => {
    frase = [];
    atualizarFrase();
});

document.getElementById("falar").addEventListener("click", () => {
    const texto = frase.join(" ");

    if (!texto) return;

    if (!("speechSynthesis" in window)) {
        alert("A voz não está disponível neste dispositivo.");
        return;
    }

    window.speechSynthesis.cancel();

    const mensagem = new SpeechSynthesisUtterance(texto);

    mensagem.lang = "pt-PT";
    mensagem.rate = 0.9;

    window.speechSynthesis.speak(mensagem);
});

mostrarCategorias();
