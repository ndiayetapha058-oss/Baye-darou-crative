// ============================================
// SYSTÈME D'AUTHENTIFICATION
// ============================================

// Fonction pour sauvegarder la session
function saveSession(userEmail) {
  const sessionData = {
    email: userEmail,
    loginTime: new Date().toISOString(),
    isLoggedIn: true
  };
  localStorage.setItem('userSession', JSON.stringify(sessionData));
}

// Fonction pour récupérer la session
function getSession() {
  const sessionData = localStorage.getItem('userSession');
  if (sessionData) {
    return JSON.parse(sessionData);
  }
  return null;
}

// Fonction pour vérifier si l'utilisateur est connecté
function isLoggedIn() {
  const session = getSession();
  return session && session.isLoggedIn === true;
}

// Fonction pour déconnecter l'utilisateur
function logout() {
  localStorage.removeItem('userSession');
  window.location.href = 'index.html';
}

// Exposer les fonctions globalement
window.logout = logout;
window.getSession = getSession;
window.isLoggedIn = isLoggedIn;
window.saveSession = saveSession;
window.updateMenu = updateMenu;

// Fonction pour mettre à jour le menu selon l'état de connexion
function updateMenu() {
  const loginButton = document.querySelector('.btn-login-nav') || document.querySelector('.btn-account-nav');
  const navButtons = document.querySelector('.nav-buttons');
  
  if (isLoggedIn()) {
    const session = getSession();
    
    // Remplacer le bouton Connexion par Mon compte
    if (loginButton) {
      loginButton.textContent = 'Mon compte';
      loginButton.href = 'dashboard.html';
      loginButton.classList.remove('btn-login-nav');
      loginButton.classList.add('btn-account-nav');
    }
    
    // Ajouter un bouton Déconnexion si le conteneur existe
    if (navButtons && !document.querySelector('.btn-logout-nav')) {
      const logoutBtn = document.createElement('a');
      logoutBtn.href = '#';
      logoutBtn.className = 'btn-nav btn-logout-nav';
      logoutBtn.textContent = 'Déconnexion';
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (confirm('Êtes-vous sûr de vouloir vous déconnecter ?')) {
          logout();
        }
      });
      navButtons.appendChild(logoutBtn);
    }
  } else {
    // S'assurer que le bouton Connexion est visible
    if (loginButton) {
      loginButton.textContent = 'Connexion';
      loginButton.href = 'login.html';
      loginButton.classList.remove('btn-account-nav');
      loginButton.classList.add('btn-login-nav');
    }
    
    // Supprimer le bouton Déconnexion s'il existe
    const logoutBtn = document.querySelector('.btn-logout-nav');
    if (logoutBtn) {
      logoutBtn.remove();
    }
  }
}

// Initialiser le menu au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
  updateMenu();
});

