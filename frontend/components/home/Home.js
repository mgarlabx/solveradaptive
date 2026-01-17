const Home = {

    container: document.getElementById('home-container'),
    
    load() {
        this.show();
    },

    show() {

        this.container.style.display = 'block';
        this.container.innerHTML = `
        <div id="home-sections">
            <div id="home-curriculum" class="home-section-card" onclick="Section.show(0)">
                <div class="home-card-icon">
                    ${Icons.curriculum}
                </div>
                <div class="home-card-content">
                    <h3>Currículo de Referência</h3>
                    <p>Estrutura curricular completa com módulos, competências, desafios e conteúdos.</p>
                </div>
                <div class="home-card-arrow">
                    ${Icons.arrow}
                </div>
            </div>
            
            <div id="home-experience" class="home-section-card" onclick="Section.show(1)">
                <div class="home-card-icon">
                    ${Icons.experience}
                </div>
                <div class="home-card-content">
                    <h3>Experiência Adaptativa</h3>
                    <p>Aprendizado personalizado que se adapta ao perfil e interesses de cada aluno.</p>
                </div>
                <div class="home-card-arrow">
                    ${Icons.arrow}
                </div>
            </div>
        </div>
        `;
    }, 

    close () {
        this.container.style.display = 'none';
    }
}