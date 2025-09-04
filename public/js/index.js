const myModal = new bootstrap.Modal("#register-modal");
let logged = sessionStorage.getItem("logged");
const session = localStorage.getItem("session");

checkLogged();

document.getElementById("register-modal").addEventListener("shown.bs.modal", function () {
    document.querySelector(".btn.button-default").focus();
});

//logar no sistema
document.getElementById("login-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("email-input").value;
    const senha = document.getElementById("password-input").value;
    const check = document.getElementById("session-check").checked;

    const account = getAccount(email);

    //validações
    if (!account) {
        alert("Ops! Verifique o usuário ou a senha.");
        return;
    }

    if (account) {
        if (account.password !== senha) {
            alert("Ops! Verifique o usuário ou a senha.");
            return;
        }

        saveSession(email, check);


        window.location.href = "home.html";

    }




});


//cria conta
document.getElementById("create-form").addEventListener("submit", function (e) {
    e.preventDefault();

    // Lógica para criar conta

    const email = document.getElementById("email-create-input").value;
    const senha = document.getElementById("password-create-input").value;
    const confirmarSenha = document.getElementById("confirmPassword").value;

    //funções de validação

    if (email.length < 5) {
        alert("Por favor, insira um email válido.");
        return;
    }

    if (senha.length < 6) {
        alert("A senha deve ter pelo menos 6 caracteres.");
        return;
    }

    if (senha !== confirmarSenha) {
        alert("As senhas não coincidem.");
        return;
    } else {

    }
    //salvar dados de login
    saveAccount({
        login: email,
        password: senha,
        transactions: []
    });


    // Se todas as validações passarem, prosseguir com a criação da conta

    alert("Conta criada com sucesso!");
    myModal.hide();


});

function checkLogged() {
    if (session) {
        sessionStorage.setItem("logged", session);
        logged = session;
    }

    if (logged) {
        saveSession(logged, session);

        window.location.href = "home.html";
    }
}


//salvar dados de login

function saveAccount(data) {
    localStorage.setItem(data.login, JSON.stringify(data));

}

//salvar sessão
function saveSession(data, saveSession) {
    if (saveSession) {
        localStorage.setItem("session", data);
    }
    sessionStorage.setItem("logged", data);
}


//pegar dados de login
function getAccount(key) {
    const account = localStorage.getItem(key);
    if (account) {
        return JSON.parse(account);
    } else {
        return "";
    }

}

