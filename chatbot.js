// Chatbot functionality - Script réutilisable
(function() {
  // Attendre que le DOM soit chargé
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initChatbot);
  } else {
    initChatbot();
  }

  function initChatbot() {
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotWindow = document.getElementById('chatbotWindow');
    const chatbotClose = document.getElementById('chatbotClose');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotMessages = document.getElementById('chatbotMessages');
    const chatbotContainer = document.getElementById('chatbotContainer');

    if (!chatbotToggle || !chatbotWindow) return;

    // Ouvrir/Fermer le chat
    chatbotToggle.addEventListener('click', () => {
      chatbotWindow.classList.toggle('active');
      chatbotContainer.classList.toggle('active');
    });

    if (chatbotClose) {
      chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
        chatbotContainer.classList.remove('active');
      });
    }

    // Réponses automatiques
    const responses = {
      'bonjour': 'Bonjour ! Comment puis-je vous aider ?',
      'salut': 'Salut ! Que puis-je faire pour vous ?',
      'service': 'Nous proposons : Design Graphique, Sites Web, Photographie, Communication Digitale et Stratégie de Marque. Lequel vous intéresse ?',
      'tarif': 'Nos tarifs varient selon le projet. Contactez-nous à ndiayetapha058@gmail.com ou au +221 77 873 09 56 pour un devis personnalisé.',
      'prix': 'Nos tarifs varient selon le projet. Contactez-nous à ndiayetapha058@gmail.com ou au +221 77 873 09 56 pour un devis personnalisé.',
      'contact': 'Vous pouvez nous contacter par email : ndiayetapha058@gmail.com ou par téléphone : +221 77 873 09 56. Nous sommes basés à Dakar, Sénégal.',
      'adresse': 'Nous sommes situés à Dakar, Sénégal.',
      'merci': 'De rien ! N\'hésitez pas si vous avez d\'autres questions.',
      'au revoir': 'Au revoir ! À bientôt !',
      'design': 'Nous créons des logos, identités visuelles et designs modernes. Voulez-vous en savoir plus ?',
      'site web': 'Nous concevons des sites web modernes et responsives. Souhaitez-vous un devis ?',
      'photo': 'Nous proposons des services de photographie et montage vidéo professionnels.',
      'baye darou': 'Baye darou creative est une agence spécialisée dans la création visuelle, le design graphique et la communication numérique à Dakar.',
      'qui êtes-vous': 'Nous sommes Baye darou creative, une agence créative basée à Dakar, Sénégal.',
      'devis': 'Pour obtenir un devis personnalisé, contactez-nous à ndiayetapha058@gmail.com ou au +221 77 873 09 56.',
      'portfolio': 'Découvrez nos réalisations dans la section Galerie de notre site.',
      'partenaire': 'Nous collaborons avec plusieurs marques et agences créatives. Visitez notre page Partenaires pour en savoir plus.',
    };

    function getBotResponse(userMessage) {
      const lowerMessage = userMessage.toLowerCase();
      for (const [key, response] of Object.entries(responses)) {
        if (lowerMessage.includes(key)) {
          return response;
        }
      }
      return 'Merci pour votre message ! Pour plus d\'informations, contactez-nous à ndiayetapha058@gmail.com ou visitez notre page Contact.';
    }

    function addMessage(text, isBot = false) {
      if (!chatbotMessages) return;
      const messageDiv = document.createElement('div');
      messageDiv.className = `message ${isBot ? 'bot-message' : 'user-message'}`;
      const contentDiv = document.createElement('div');
      contentDiv.className = 'message-content';
      contentDiv.innerHTML = `<p>${text}</p>`;
      messageDiv.appendChild(contentDiv);
      chatbotMessages.appendChild(messageDiv);
      chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function sendMessage() {
      if (!chatbotInput) return;
      const message = chatbotInput.value.trim();
      if (message) {
        addMessage(message, false);
        chatbotInput.value = '';
        setTimeout(() => {
          const botResponse = getBotResponse(message);
          addMessage(botResponse, true);
        }, 1000);
      }
    }

    if (chatbotSend) {
      chatbotSend.addEventListener('click', sendMessage);
    }

    if (chatbotInput) {
      chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
          sendMessage();
        }
      });
    }
  }
})();

// Menu hamburger pour mobile
(function() {
  function initMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mainNav = document.getElementById('mainNav');
    
    if (menuToggle && mainNav) {
      menuToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        const isActive = mainNav.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isActive);
      });
      
      // Fermer le menu quand on clique sur un lien
      const navLinks = mainNav.querySelectorAll('a');
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          mainNav.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
        });
      });
      
      // Fermer le menu quand on clique en dehors
      document.addEventListener('click', (e) => {
        if (!mainNav.contains(e.target) && !menuToggle.contains(e.target)) {
          mainNav.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }
  
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMenu);
  } else {
    initMenu();
  }
})();

