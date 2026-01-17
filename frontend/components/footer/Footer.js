const Footer = {
    container: document.getElementById('footer-container'),

    load() {
        this.container.innerHTML = `
            <img src="assets/images/cubo.png" alt="Solvertank" style="height: 30px; margin-right: 10px; vertical-align: middle;">
            &copy; 2026 Solvertank - Todos os direitos reservados
        `;
    }
}