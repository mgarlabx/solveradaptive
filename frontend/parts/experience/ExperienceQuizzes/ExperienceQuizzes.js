const ExperienceQuizzes = {

    items: [],
    currentQuiz: null,
    selectedAnswer: null,

    render() {
        const challenge = Storage.get('challenge');
        if (!challenge) {
            Notification.show('Ainda não há um desafio gerado para este módulo.', 'warning');
            return '';
        }

        const quizzes = Storage.get('quizzes');
        if (!quizzes) return ExperienceHome.generateButton('experience_quizzes');

        this.items = quizzes;
        const cards = this.items.map((item, index) => `
            <div class="curriculum-card" style="cursor: pointer;" onclick="ExperienceQuizzes.openModal(${index})">
                <div class="curriculum-number">${index + 1}</div>
                <div class="curriculum-content">
                    <h3>${item.question.substring(0, 100)}...</h3>  
                </div>
            </div>
        `);

        return `
            <div class="quizzes-container">
                <div class="curriculum-list">${cards.join('')}</div>
                ${Tools.thumbsUpDown.render()}
            </div>
            <div id="quizzes-modal" class="quizzes-modal" onclick="ExperienceQuizzes.closeModal(event)">
                <div class="quizzes-modal-content" onclick="event.stopPropagation()">
                    <span class="quizzes-close" onclick="ExperienceQuizzes.closeModal()">&times;</span>
                    <div class="quizzes-question" id="quizzes-question"></div>
                    <div class="quizzes-options" id="quizzes-options"></div>
                    <div class="quizzes-feedback" id="quizzes-feedback"></div>
                </div>
            </div>
        `;
    },


    openModal(index) {
        this.currentQuiz = this.items[index];
        this.selectedAnswer = null;

        const modal = document.getElementById('quizzes-modal');
        const questionDiv = document.getElementById('quizzes-question');
        const optionsDiv = document.getElementById('quizzes-options');
        const feedbackDiv = document.getElementById('quizzes-feedback');

        // Display question
        let questionText = this.currentQuiz.question;
        questionText = questionText.replace(/\n/g, '<br>');
        questionDiv.innerHTML = questionText;

        // Convert options from object format (option_A, option_B, etc.) to array
        const letters = ['A', 'B', 'C', 'D', 'E'];
        const options = letters
            .map(letter => this.currentQuiz[`option_${letter}`])
            .filter(option => option !== undefined && option !== null);

        // Display options
        const optionsHTML = options.map((option, idx) => `
            <div class="quizzes-option" onclick="ExperienceQuizzes.selectAnswer(${idx})" id="quizzes-option-${idx}">
                <span class="quizzes-option-letter">${letters[idx]}</span>
                <span class="quizzes-option-text">${option}</span>
            </div>
        `).join('');

        optionsDiv.innerHTML = optionsHTML;

        // Clear feedback
        feedbackDiv.innerHTML = '';
        feedbackDiv.style.display = 'none';

        modal.style.display = 'block';
    },

    closeModal(event) {
        if (!event || event.target.id === 'quizzes-modal' || event.target.className === 'quizzes-close') {
            const modal = document.getElementById('quizzes-modal');
            modal.style.display = 'none';
            this.currentQuiz = null;
            this.selectedAnswer = null;
        }
    },

    selectAnswer(answerIndex) {
        // Prevent selecting again if already answered
        if (this.selectedAnswer !== null) return;

        this.selectedAnswer = answerIndex;

        // Correct answer is already a number from 0 to 4
        const correctAnswer = this.currentQuiz.correct;

        // Mark the selected answer
        const selectedOption = document.getElementById(`quizzes-option-${answerIndex}`);
        const correctOption = document.getElementById(`quizzes-option-${correctAnswer}`);

        // Count total options
        const letters = ['A', 'B', 'C', 'D', 'E'];
        const totalOptions = letters.filter(letter => this.currentQuiz[`option_${letter}`]).length;

        // Disable all options
        for (let idx = 0; idx < totalOptions; idx++) {
            const option = document.getElementById(`quizzes-option-${idx}`);
            if (option) {
                option.style.pointerEvents = 'none';
            }
        }

        // Mark correct and incorrect
        if (answerIndex === correctAnswer) {
            selectedOption.classList.add('quizzes-option-correct');
        } else {
            selectedOption.classList.add('quizzes-option-incorrect');
            if (correctOption) {
                correctOption.classList.add('quizzes-option-correct');
            }
        }

        // Show feedback
        let feedbackTetx = this.currentQuiz.feedback;
        feedbackTetx = feedbackTetx.replace(/\n/g, '<p>');
        const feedbackDiv = document.getElementById('quizzes-feedback');
        feedbackDiv.innerHTML = feedbackTetx;
        feedbackDiv.style.display = 'block';
    },


    async generate() {
        const schema_type = 'list';
        const schema_item = {
            question: 'string',
            option_A: 'string',
            option_B: 'string',
            option_C: 'string',
            option_D: 'string',
            option_E: 'string',
            correct: 'number',
            feedback: 'string'
        };
        content = await Ai.fetch(Module.promptQuizzes, 0, schema_type, schema_item);
        content = JSON.parse(content);
        content = content.items_dummy || null;
        return content;
    },
}
