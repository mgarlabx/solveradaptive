const ExperienceChallenge = {
    render() {
        const challenge = Storage.get('challenge');
        if (!challenge) return ExperienceHome.generateButton('experience_challenge');

        let content = challenge;
        content = content.replace(/\n/g, '<br>');
        content = Tools.parse(content);

        let divDeliverables = '';
        Student.deliverables.forEach(deliverable => {

            divDeliverables += `
                    <div class="deliverable-item">
                        <div class="deliverable-sprint">Sprint ${deliverable.sprint}: ${deliverable.title}</div>
                        <div class="deliverable-instructions">${deliverable.instructions}</div>
                        <div class="deliverable-submit">
                            <input type="file" id="file-deliverable-${deliverable.id_deliverable}" class="file-input-hidden" onchange="ExperienceChallenge.submit(event, ${deliverable.id_deliverable})">
                            <button class="btn-submit-deliverable" onclick="document.getElementById('file-deliverable-${deliverable.id_deliverable}').click(); return false;">
                                ${Icons.upload}
                                <span>Enviar Arquivo</span>
                            </button>
                            <div id="subject-header-prompt" onclick="ExperienceChallenge.showPromptDeliverable(${deliverable.id_deliverable})">
                                <div title="Ver prompt">${Icons.prompt}</div>
                            </div>

        
                        </div>
                    </div>
                `;

        });

        return `
                <div class="challenge-content">
                    <div class="challenge-description">
                        <h4>Título</h4>
                        <p>${Module.challenge}</p>
                    </div>

                    <div class="challenge-description">
                        <h4>Descrição</h4>
                        <p>${content}</p>
                    </div>

                    <div class="challenge-deliverables">
                        <h4>Entregáveis</h4>
                        &nbsp;<br>
                        <div class="deliverable-list">
                           ${divDeliverables}
                        </div>
                    </div>
                    ${Tools.thumbsUpDown.render()}
                </div>
            `;

    },


    async generate() {
        const content = await Ai.fetch(Module.promptChallenge, 1);
        return content;
    },


    // Prompt para analisar as entregas submetidas por upload de PDF
    preparePromptDeliverable(id_deliverable) {
        const deliverable = Student.deliverables.find(d => d.id_deliverable === id_deliverable);
        let prompt = Prompt.getPromptByPart('experience_challenge_deliverable');
        prompt = prompt.replaceAll('[[SPRINT]]', deliverable.sprint);
        prompt = prompt.replaceAll('[[SPRINT_TITLE]]', deliverable.title);
        prompt = prompt.replaceAll('[[SPRINT_INSTRUCTIONS]]', deliverable.instructions);
        return prompt;
    },

    showPromptDeliverable(id_deliverable) {
        const prompt = this.preparePromptDeliverable(id_deliverable);
        Prompt.show(prompt);
    },

    async submit(event, id_deliverable) {
        const file = event.target.files[0];
        if (!file) return;
        
        const button = event.target.closest('.deliverable-submit').querySelector('.btn-submit-deliverable');
        Tools.buttonSpinner.show(button);

        try {

            // Validações básicas do arquivo
            if (!file) {
                Notification.show('Erro ao ler o arquivo. Por favor, tente novamente.');
                return;
            }
            if (file.size > 5 * 1024 * 1024) { // 5 MB
                Notification.show('O arquivo excede o tamanho máximo permitido de 5 MB.');
                return;
            }
            if (file.type !== 'application/pdf') {
                Notification.show('Tipo de arquivo não suportado. Por favor, envie um PDF.');
                return;
            }

            const input = this.preparePromptDeliverable(id_deliverable);
            if (!input) {
                Notification.show('Não foi possível gerar o prompt para este entregável.');
                return;
            }

            const uploadFormData = new FormData();
            uploadFormData.append('input', input);
            uploadFormData.append('file', file);
            uploadFormData.append('id_student', Student.id_student);
            uploadFormData.append('id_module', Module.id_module);
            uploadFormData.append('sprint', Student.deliverables.find(d => d.id_deliverable === id_deliverable).sprint);

            
            const uploadOptions = {
                method: "POST",
                body: uploadFormData,
            };

            const response = await fetch(`${Settings.backendPath}index_upload.php`, uploadOptions);
            
            if (!response.ok) {
                const errorText = await response.text();
                console.error('Server error:', errorText);
                Notification.show(`Erro no servidor (${response.status}): ${errorText}`);
                return;
            }
            
            const result = await response.json();

            if (result.error) {
                Notification.show(`Erro: ${result.error}`);
                return;
            }

            // Exibir resultado no modal
            this.showResultModal(result.response);

        } finally {
            // Restaura o conteúdo original do botão
            Tools.buttonSpinner.hide(button);
            // Reset do input para permitir novo upload
            event.target.value = '';
        }
    },

     showResultModal(text) {
        // Criar ou obter modal
        let modal = document.getElementById('file-result-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'file-result-modal';
            modal.className = 'file-result-modal';
            modal.innerHTML = `
                <div class="file-result-modal-overlay"></div>
                <div class="file-result-modal-content">
                    <div class="file-result-modal-header">
                        <h3>Resultado da Análise</h3>
                        <button class="btn-close-file-modal" aria-label="Fechar">${Icons.close}</button>
                    </div>
                    <div id="file-result-modal-body" class="file-result-modal-body"></div>
                </div>
            `;
            document.body.appendChild(modal);

            // Fechar ao clicar no overlay
            modal.querySelector('.file-result-modal-overlay').addEventListener('click', () => {
                this.closeResultModal();
            });

            // Fechar ao clicar no botão
            modal.querySelector('.btn-close-file-modal').addEventListener('click', () => {
                this.closeResultModal();
            });

            // Fechar ao pressionar Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && modal.style.display === 'flex') {
                    this.closeResultModal();
                }
            });
        }

        // Formatar e exibir o resultado
        const bodyElement = document.getElementById('file-result-modal-body');

        if (typeof text === 'object') {
            bodyElement.innerHTML = `<pre>${JSON.stringify(text, null, 2)}</pre>`;
        } else {
            let parsedText = ""
            if (text) {
                parsedText = Tools.parse(text);
                parsedText = parsedText.replace(/\n/g, '<br>');
            }
            bodyElement.innerHTML = `<p>${parsedText}</p>`;
        }

        // Mostrar modal
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    },

    closeResultModal() {
        const modal = document.getElementById('file-result-modal');
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = '';
        }
    },
}
