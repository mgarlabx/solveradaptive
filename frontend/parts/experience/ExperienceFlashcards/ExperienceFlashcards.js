const ExperienceFlashcards = {

    items: [],
    isFlipped: false,

    render() {
        const challenge = Storage.get('challenge');
        if (!challenge) {
            Notification.show('Ainda não há um desafio gerado para este módulo.', 'warning');
            return '';
        }
        const flashcards = Storage.get('flashcards');
        if (!flashcards) return ExperienceHome.generateButton('experience_flashcards');

        this.items = flashcards;

        const cards = this.items.map((item, index) => `
            <div class="curriculum-card" style="cursor: pointer;" onclick="ExperienceFlashcards.openModal(${index})">
                <div class="curriculum-number">${index + 1}</div>
                <div class="curriculum-content">
                    <h3>${item.title}</h3>  
                </div>
            </div>
        `);

        return `
            <div class="flashcards-container">
                <div class="curriculum-list">${cards.join('')}</div>
                ${Tools.thumbsUpDown.render()}
            </div>
            <div id="flashcard-modal" class="flashcard-modal" onclick="ExperienceFlashcards.closeModal(event)">
                <div class="flashcard-modal-content" onclick="event.stopPropagation()">
                    <span class="flashcard-close" onclick="ExperienceFlashcards.closeModal()">&times;</span>
                    <div class="flashcard-scene" onclick="ExperienceFlashcards.flipCard()">
                        <div class="flashcard-card" id="flashcard-card">
                            <div class="flashcard-face flashcard-front">
                                <div class="flashcard-content" id="flashcard-front-content"></div>
                            </div>
                            <div class="flashcard-face flashcard-back">
                                <div class="flashcard-content" id="flashcard-back-content"></div>
                            </div>
                        </div>
                    </div>
                    <div class="flashcard-instruction">Clique no card para virar</div>
                </div>
            </div>
        `;
    },

    openModal(index) {
        const flashcard = this.items[index];
        const modal = document.getElementById('flashcard-modal');
        const frontContent = document.getElementById('flashcard-front-content');
        const backContent = document.getElementById('flashcard-back-content');
        const card = document.getElementById('flashcard-card');

        frontContent.innerHTML = flashcard.front;
        backContent.innerHTML = flashcard.back;

        // Reset flip state
        this.isFlipped = false;
        card.classList.remove('flashcard-flipped');

        modal.style.display = 'block';
    },

    closeModal(event) {
        if (!event || event.target.id === 'flashcard-modal' || event.target.className === 'flashcard-close') {
            const modal = document.getElementById('flashcard-modal');
            modal.style.display = 'none';
        }
    },

    flipCard() {
        const card = document.getElementById('flashcard-card');
        this.isFlipped = !this.isFlipped;

        if (this.isFlipped) {
            card.classList.add('flashcard-flipped');
        } else {
            card.classList.remove('flashcard-flipped');
        }
    },

    async generate() {
        const schema_type = 'list';
        const schema_item = {
            title: 'string',
            front: 'string',
            back: 'string'
        };
        content = await Ai.fetch(Module.promptFlashcards, 0, schema_type, schema_item);
        content = JSON.parse(content);
        content = content.items_dummy || null;
        return content;
    },
}
