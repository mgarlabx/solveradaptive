const Tools = {
    
    bullet(text, format = 'html') {
        
        let bulletedText;
        try {
            bulletedText = JSON.parse(text);
            let tx = '';
            if (format == 'html') tx += '<ul>';
            bulletedText.forEach((item, index) => {
                // Acrescenta ponto final se não houver
                if (!item.trim().endsWith('.')) {
                    item = item.trim() + '.';
                }
                if (format == 'markdown') {
                    tx += `- ${item}\n`;
                } else {
                    tx += `<li>${item}</li>`;
                }
            });
            if (format === 'html') tx += '</ul>';
            bulletedText = tx;
        } catch (e) {
            bulletedText = text;
        }

        if (format === 'html') {
            bulletedText = this.parse(bulletedText, false);
            bulletedText = Links.replaceLinks(bulletedText);

            // Aguardar o próximo frame para anexar os event listeners aos links criados
            setTimeout(() => {
                const container = document.getElementById('home-container');
                if (container) {
                    Links.attachReferenceLinks(container);
                }
            }, 0);
        }

        return bulletedText;
    },

    parse(text, doubleLineBreaks = true) {
        let parsedText = text;
        parsedText = marked.parse(parsedText);
        parsedText = parsedText.replace(/<a /g, '<a target="_blank" ');
        if (doubleLineBreaks) {
            parsedText = parsedText.replace(/\n/g, '<p>&nbsp;</p>');
        }
        return parsedText;
    },

    buttonSpinner: {
        show(button) {
            if (!button) return;

            // Guarda o conteúdo original e dimensões
            button.dataset.originalContent = button.innerHTML;
            button.dataset.originalWidth = button.offsetWidth + 'px';
            button.dataset.originalHeight = button.offsetHeight + 'px';

            // Aplica as dimensões fixas
            button.style.width = button.dataset.originalWidth;
            button.style.height = button.dataset.originalHeight;
            button.style.minWidth = button.dataset.originalWidth;

            // Mostra apenas o spinner sem texto
            button.innerHTML = `
                <div class="spinner" style="display: flex; align-items: center; justify-content: center; margin: 0; width: 100%; height: 100%;">
                    <div class="spinner-circle" style="background: rgba(255, 255, 255, 0.8);"></div>
                    <div class="spinner-circle" style="background: rgba(255, 255, 255, 0.8);"></div>
                    <div class="spinner-circle" style="background: rgba(255, 255, 255, 0.8);"></div>
                </div>
            `;
            button.disabled = true;
        },

        hide(button) {
            if (!button || !button.dataset.originalContent) return;

            // Restaura o conteúdo e remove as dimensões fixas
            button.innerHTML = button.dataset.originalContent;
            button.style.width = '';
            button.style.height = '';
            button.style.minWidth = '';
            button.disabled = false;

            // Remove os dados armazenados
            delete button.dataset.originalContent;
            delete button.dataset.originalWidth;
            delete button.dataset.originalHeight;

        }
    },

    thumbsUpDown: {
        render() {
            return `
                <div class="thumbs-container">
                    <button id="thumbs-up-button" class="thumb-button" title="Gostei">
                        <span class="thumb-icon">&#128077;</span>
                    </button>
                    <button id="thumbs-down-button" class="thumb-button" title="Não gostei">
                        <span class="thumb-icon">&#128078;</span>
                    </button>
                </div>
            `;
        },

        attachEventListeners() {
            const thumbsUpBtn = document.getElementById('thumbs-up-button');
            const thumbsDownBtn = document.getElementById('thumbs-down-button');

            if (thumbsUpBtn) {
                thumbsUpBtn.addEventListener('click', () => {
                    thumbsUpBtn.classList.add('selected');
                    thumbsDownBtn.classList.remove('selected');
                    this.closeFeedbackModal();
                });
            }

            if (thumbsDownBtn) {
                thumbsDownBtn.addEventListener('click', () => {
                    thumbsDownBtn.classList.add('selected');
                    thumbsUpBtn.classList.remove('selected');
                    this.showFeedbackModal();
                });
            }
        },

        showFeedbackModal() {
            // Remove modal existente se houver
            this.closeFeedbackModal();

            const modal = document.createElement('div');
            modal.id = 'feedback-modal';
            modal.className = 'feedback-modal';
            modal.innerHTML = `
                <div class="feedback-modal-content">
                    <button class="feedback-modal-close" aria-label="Fechar">&times;</button>
                    <h3 class="feedback-modal-title">O que deu errado?</h3>
                    <div class="feedback-options">
                        <button class="feedback-option" data-feedback="wrong-info">
                            Informações erradas
                        </button>
                        <button class="feedback-option" data-feedback="offensive">
                            Conteúdo ofensivo/perigoso
                        </button>
                        <button class="feedback-option" data-feedback="low-quality">
                            Baixa qualidade
                        </button>
                        <button class="feedback-option" data-feedback="other">
                            Outro problema
                        </button>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            // Event listeners
            const closeBtn = modal.querySelector('.feedback-modal-close');
            const options = modal.querySelectorAll('.feedback-option');

            closeBtn.addEventListener('click', () => this.closeFeedbackModal());
            modal.addEventListener('click', (e) => {
                if (e.target === modal) this.closeFeedbackModal();
            });

            options.forEach(option => {
                option.addEventListener('click', (e) => {
                    const feedback = e.target.dataset.feedback;
                    this.handleFeedback(feedback);
                });
            });

            // Anima a entrada
            setTimeout(() => modal.classList.add('show'), 10);
        },

        closeFeedbackModal() {
            const modal = document.getElementById('feedback-modal');
            if (modal) {
                modal.classList.remove('show');
                setTimeout(() => modal.remove(), 300);
            }
        },

        handleFeedback(feedback) {
            console.log('Feedback recebido:', feedback);
            // Aqui você pode adicionar lógica para enviar o feedback para um servidor
            this.closeFeedbackModal();
        }
    },

};