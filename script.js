// BANCO DE DADOS COM 5 ALTERNATIVAS
const questions = [
    {
        id: 23,
        category: "Desenvolvimento de Sistemas",
        text: "Um desenvolvedor de software foi encarregado de criar um sistema IoT para uma empresa de automação residencial e industrial. Considerando os requisitos, o programador escolheu uma linguagem:",
        options: [
            { id: 'a', text: "de baixo nível para melhor controle sobre o hardware." },
            { id: 'b', text: "voltada exclusivamente para desenvolvimento web." },
            { id: 'c', text: "baseada em blocos gráficos para facilitar o aprendizado." },
            { id: 'd', text: "específica para processamento de texto apenas." },
            { id: 'e', text: "de alto nível com suporte a bibliotecas específicas para IoT e microcontroladores." }
        ]
    },
    {
        id: 24,
        category: "Banco de Dados",
        text: "Qual das seguintes alternativas apresenta a função do comando 'COMMIT' em uma transação SQL?",
        options: [
            { id: 'a', text: "Desfazer as alterações realizadas na transação atual." },
            { id: 'b', text: "Salvar permanentemente todas as alterações feitas na transação." },
            { id: 'c', text: "Excluir todos os registros da tabela afetada." },
            { id: 'd', text: "Criar um backup automático do banco de dados." },
            { id: 'e', text: "Bloquear o acesso de outros usuários à tabela." }
        ]
    }
];

let currentQuestionIndex = 0;
let userAnswers = {};

function showScreen(screenId) {
    document.getElementById('login-screen').classList.add('hidden');
    document.getElementById('register-screen').classList.add('hidden');
    document.getElementById('test-screen').classList.add('hidden');
    document.getElementById(screenId).classList.remove('hidden');
    if(screenId === 'test-screen') renderQuestion();
}

// VALIDAÇÃO DE CADASTRO COM REQUISITOS ESTREITOS
function handleRegister() {
    const nome = document.getElementById('reg-nome').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const senha = document.getElementById('reg-senha').value.trim();
    const errorDiv = document.getElementById('register-error');

    // Regex simples para validar e-mail (deve ter algo, @ e algo)
    const emailRegex = /\S+@\S+\.\S+/;

    if (!nome || !email || !senha) {
        showError("Erro: Todos os campos são obrigatórios!");
        return;
    }

    if (!emailRegex.test(email)) {
        showError("Erro: Insira um e-mail válido (exemplo@email.com)!");
        return;
    }

    if (senha.length < 6) {
        showError("Erro: A senha deve ter no mínimo 6 caracteres!");
        return;
    }

    alert("Cadastro realizado com sucesso!");
    errorDiv.style.display = 'none';
    showScreen('login-screen');
}

function showError(msg) {
    const errorDiv = document.getElementById('register-error');
    errorDiv.innerText = msg;
    errorDiv.style.display = 'block';
}

function handleLogin() {
    const user = document.getElementById('login-user').value.trim();
    const pass = document.getElementById('login-pass').value.trim();
    if (!user || !pass) {
        alert("Preencha os campos!");
        return;
    }
    showScreen('test-screen');
}

function renderQuestion() {
    const q = questions[currentQuestionIndex];
    document.getElementById('q-number').innerText = `Questão ${q.id}`;
    document.getElementById('q-category').innerText = q.category;
    document.getElementById('q-text').innerText = q.text;

    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progress}%`;

    const container = document.getElementById('options-container');
    container.innerHTML = '';
    
    q.options.forEach(opt => {
        const isChecked = userAnswers[currentQuestionIndex] === opt.id ? 'checked' : '';
        container.innerHTML += `
            <label class="option">
                <input type="radio" name="answer" value="${opt.id}" ${isChecked}>
                <span>${opt.id}) ${opt.text}</span>
            </label>
        `;
    });

    document.getElementById('btn-prev').disabled = (currentQuestionIndex === 0);
    const btnNext = document.getElementById('btn-next');
    btnNext.innerText = (currentQuestionIndex === questions.length - 1) ? "Finalizar Prova" : "Salvar e Próxima";
}

function nextQuestion() {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (selected) userAnswers[currentQuestionIndex] = selected.value;

    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        renderQuestion();
    } else {
        alert("Prova Finalizada!");
    }
}

function prevQuestion() {
    const selected = document.querySelector('input[name="answer"]:checked');
    if (selected) userAnswers[currentQuestionIndex] = selected.value;

    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        renderQuestion();
    }
}