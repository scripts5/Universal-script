// SISTEMA DE AUTENTICAÇÃO
class AuthSystem {
    constructor() {
        this.users = JSON.parse(localStorage.getItem('users') || '[]');
        this.currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    }

    // Registrar usuário
    register(username, email, password) {
        if (this.users.find(u => u.email === email)) {
            return { success: false, message: 'Email já cadastrado!' };
        }

        const user = {
            id: Date.now(),
            username,
            email,
            password: btoa(password),
            createdAt: new Date().toISOString(),
            scripts: []
        };

        this.users.push(user);
        localStorage.setItem('users', JSON.stringify(this.users));
        
        return { success: true, message: 'Conta criada com sucesso!' };
    }

    // Login
    login(email, password) {
        const user = this.users.find(u => 
            u.email === email && u.password === btoa(password)
        );

        if (!user) {
            return { success: false, message: 'Email ou senha incorretos!' };
        }

        this.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        return { success: true, message: 'Login realizado!', user };
    }

    // Logout
    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    }

    // Verificar se está logado
    isLoggedIn() {
        return this.currentUser !== null;
    }

    // Verificar se pode postar (7+ dias)
    canPost() {
        if (!this.isLoggedIn()) return false;

        const created = new Date(this.currentUser.createdAt);
        const now = new Date();
        const daysDiff = (now - created) / (1000 * 60 * 60 * 24);

        return daysDiff >= 7;
    }

    // Postar script
    postScript(gameId, scriptName, scriptCode) {
        if (!this.isLoggedIn()) {
            return { success: false, message: 'Faça login primeiro!' };
        }

        if (!this.canPost()) {
            const created = new Date(this.currentUser.createdAt);
            const now = new Date();
            const daysLeft = 7 - Math.floor((now - created) / (1000 * 60 * 60 * 24));
            
            return { 
                success: false, 
                message: `Sua conta precisa ter 7 dias! Faltam ${daysLeft} dias.` 
            };
        }

        const script = {
            id: Date.now(),
            gameId,
            name: scriptName,
            code: scriptCode,
            author: this.currentUser.username,
            createdAt: new Date().toISOString(),
            downloads: 0,
            rating: 0
        };

        // Salvar no usuário
        this.currentUser.scripts.push(script);
        const userIndex = this.users.findIndex(u => u.id === this.currentUser.id);
        this.users[userIndex] = this.currentUser;
        
        localStorage.setItem('users', JSON.stringify(this.users));
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));

        // Salvar script global
        let allScripts = JSON.parse(localStorage.getItem('userScripts') || '[]');
        allScripts.push(script);
        localStorage.setItem('userScripts', JSON.stringify(allScripts));

        return { success: true, message: 'Script postado com sucesso!' };
    }

    // Obter info do usuário
    getUserInfo() {
        if (!this.isLoggedIn()) return null;

        const created = new Date(this.currentUser.createdAt);
        const now = new Date();
        const accountAge = Math.floor((now - created) / (1000 * 60 * 60 * 24));

        return {
            username: this.currentUser.username,
            email: this.currentUser.email,
            accountAge,
            canPost: this.canPost(),
            scriptsPosted: this.currentUser.scripts.length
        };
    }
}

// Instância global
const Auth = new AuthSystem();

// Verificar login para postar
function checkLogin() {
    if (!Auth.isLoggedIn()) {
        alert('Faça login para postar scripts!');
        window.location = 'login.html';
        return;
    }

    if (!Auth.canPost()) {
        const info = Auth.getUserInfo();
        const daysLeft = 7 - info.accountAge;
        alert(`Sua conta precisa ter 7 dias!\nFaltam ${daysLeft} dias.`);
        return;
    }

    window.location = 'upload.html';
}

// Atualizar UI baseado no login
function updateAuthUI() {
    const userArea = document.querySelector('.user-area');
    if (!userArea) return;

    if (Auth.isLoggedIn()) {
        const info = Auth.getUserInfo();
        userArea.innerHTML = `
            <div class="user-info">
                <i class="fas fa-user"></i> ${info.username}
                <span class="account-age">(${info.accountAge} dias)</span>
            </div>
            <button class="btn-logout" onclick="logout()">
                <i class="fas fa-sign-out-alt"></i> Sair
            </button>
            <button class="btn-upload" onclick="checkLogin()">
                <i class="fas fa-upload"></i> Postar Script
            </button>
        `;
    }
}

function logout() {
    Auth.logout();
    location.reload();
}

// Executar ao carregar
document.addEventListener('DOMContentLoaded', updateAuthUI);
