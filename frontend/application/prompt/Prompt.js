const Prompt = {

    show(promptText, title = 'Prompt') {

        if (!promptText) {
            Notification.show('Não há prompt para exibir.');
            return;
        }

        // Criar o modal
        const modalHTML = `
            <div id="prompt-modal" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 9999;">
                <div style="background: white; border-radius: 8px; max-width: 800px; max-height: 80vh; display: flex; flex-direction: column; position: relative;">
                    <div style="padding: 30px 30px 20px 30px; border-bottom: 1px solid #e0e0e0;">
                        <button onclick="Prompt.copyToClipboard(event)" style="position: absolute; top: 10px; right: 50px; background: transparent; color: #666; border: none; padding: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: color 0.2s;" title="Copiar prompt">
                            ${Icons.copy}
                        </button>
                        <button onclick="Prompt.close()" style="position: absolute; top: 10px; right: 10px; background: transparent; color: #666; border: none; padding: 8px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: color 0.2s;" title="Fechar">
                            ${Icons.close}
                        </button>
                        <h3 style="margin: 0;">${title}</h3>
                    </div>
                    <div style="flex: 1; overflow-y: auto; padding: 20px 30px;">
                        <div id="prompt-text-content" style="white-space: pre-wrap; font-family: monospace; background: #f5f5f5; padding: 15px; border-radius: 4px; line-height: 1.6;"></div>
                    </div>
                    <div style="padding: 15px 30px; border-top: 1px solid #e0e0e0; background: #fafafa; border-radius: 0 0 8px 8px;">
                        <div style="display: flex; align-items: center; justify-content: flex-end; color: #666; font-size: 13px;">
                            <span id="prompt-char-count">0 caracteres</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Adicionar o modal ao body
        const modalDiv = document.createElement('div');
        modalDiv.innerHTML = modalHTML;
        document.body.appendChild(modalDiv.firstElementChild);

        // Converter <br> tags para quebras de linha reais (\n)
        const textWithRealLineBreaks = promptText
            .replace(/<br\s*\/?>/gi, '\n')
            .replace(/&nbsp;/gi, ' ');

        // Inserir o texto usando textContent para preservar quebras de linha
        const promptContent = document.getElementById('prompt-text-content');
        promptContent.textContent = textWithRealLineBreaks;
        promptContent.setAttribute('data-prompt-text', textWithRealLineBreaks);

        // Atualizar contador de caracteres
        this.updateCharCount(textWithRealLineBreaks);
    },

    updateCharCount(text) {
        const charCountElement = document.getElementById('prompt-char-count');
        if (charCountElement) {
            const charCount = text.length;
            charCountElement.textContent = `${charCount.toLocaleString('pt-BR')} caracteres`;
        }
    },

    async copyToClipboard(event) {
        const promptContent = document.getElementById('prompt-text-content');
        if (promptContent) {
            try {
                // Pegar o texto original preservando as quebras de linha
                const text = promptContent.getAttribute('data-prompt-text') || promptContent.textContent;
                await navigator.clipboard.writeText(text);

                // Feedback visual
                const copyButton = event.target.closest('button');
                const originalHTML = copyButton.innerHTML;
                copyButton.innerHTML = Icons.checkmark;
                copyButton.style.color = '#4CAF50';

                setTimeout(() => {
                    copyButton.innerHTML = originalHTML;
                    copyButton.style.color = '#666';
                }, 1000);
            } catch (err) {
                Notification.show('Erro ao copiar o prompt. Por favor, tente novamente.');
                console.error('Erro ao copiar:', err);
            }
        }
    },

    close() {
        const modal = document.getElementById('prompt-modal');
        if (modal) {
            modal.remove();
        }
    },

    getPromptById(id_prompt) {
        const promptItem = Prompts.list.find(item => item.id_prompt === id_prompt);
        if (!promptItem) return '';
        const content = promptItem.content;
        return this.promptPrepare(content);
    },

    getPromptByPart(part, id_unit) {
        const promptItem = Prompts.list.find(item => item.part === part);
        if (!promptItem) return '';
        const content = promptItem.content;
        return this.promptPrepare(content, id_unit);
    },

    promptPrepare(text, id_unit = null) {

        let content = text;
        content = this.promptReplaceSegments(content);

        content = content.replaceAll('[[LANGUAGE_STYLE]]', this.promptLanguageStyle()); // estilo da linguagem, conforme nível do aluno
        content = content.replaceAll('[[PROGRAM]]', Program.name); // nome do curso

        content = content.replaceAll('[[CITY]]', Student.city); // cidade do aluno
        content = content.replaceAll('[[SURVEY_ANSWER_1]]', Student.survey_answer_1); // resposta 1 do aluno
        content = content.replaceAll('[[SURVEY_ANSWER_2]]', Student.survey_answer_2); // resposta 2 do aluno
        content = content.replaceAll('[[SURVEY_ANSWER_3]]', Student.survey_answer_3); // resposta 3 do aluno
        content = content.replaceAll('[[SURVEY_ANSWER_4]]', Student.survey_answer_4); // resposta 4 do aluno

        content = content.replaceAll('[[PROGRAM_AUTHORS]]', Program.authors_id); // autores totais do curso
        content = content.replaceAll('[[PROGRAM_THEORIES]]', Program.theories_id); // teorias totais do curso
        content = content.replaceAll('[[PROGRAM_GLOSSARY]]', Program.glossary_id); // glossário total do curso
        content = content.replaceAll('[[MODULE_AUTHORS]]', Module.authors_tx); // autores do módulo
        content = content.replaceAll('[[MODULE_THEORIES]]', Module.theories_tx); // teorias do módulo

        content = content.replaceAll('[[MODULE]]', Module.module); // nome do módulo
        content = content.replaceAll('[[CHALLENGE]]', Module.challenge); // nome do desafio do módulo
        content = content.replaceAll('[[MODULE_CHALLENGE]]', this.promptModuleChallenge()); // texto do desafio do aluno gerado por IA
        content = content.replaceAll('[[DELIVERABLES]]', Student.deliverables_tx); // entregáveis personalizada do aluno

        content = content.replaceAll('[[MODULE_UNITS]]', Module.units_tx); // bullets de todas as unidades do módulo
        content = content.replaceAll('[[MODULE_UNIT]]', this.promptModuleUnit(content, id_unit)); // bullets de uma unidade específica

        return content;

    },

    promptReplaceSegments(text) {
        return text.replace(/\[\[SEGMENT:\s*(\d+)\]\]/g, (match, segmentId) => {
            const segment = PromptSegments.list.find(s => s.id == segmentId);
            return segment ? segment.content : match;
        });
    },

    promptModuleChallenge() {
        return Storage.get('challenge') || 'DESAFIO AINDA NÃO FOI DEFINIDO PARA ESTE ALUNO.';
    },

    promptLanguageStyle() {
        let tx = '# Nível da linguagem\n\n';
        if (Student.level_language == 1) {
            tx += 'Use uma linguagem muito simples e extremamente acessível. Parta do princípio que esse aluno tem muita dificuldade na compreensão de textos. Escolha palavras e construções de frases como se fosse para um aluno do último do Ensino Fundamental II (14 anos de idade).';
        } else if (Student.level_language == 2) {
            tx += 'Use uma linguagem simples e acessível. Parta do princípio que esse aluno tem alguma dificuldade na compreensão de textos. Escolha palavras e construções de frases como se fosse para um aluno do Ensino Médio (17 anos de idade).';
        } else if (Student.level_language == 3) {
            tx += 'Use uma linguagem formal e adequada ao contexto acadêmico. Parta do princípio que esse aluno tem razoável compreensão de textos. Escolha palavras e construções de frases como se fosse para um aluno universitário (20 anos de idade).';
        }
        tx += ' Mas seja objetivo, não escreva obviedades e nem frase de efeito. Foque na clareza e objetividade.'
        return tx
    },

    promptModuleUnit(text, id_unit) {
        const unit = Units.list.find(u => u.id_unit === id_unit);
        if (!unit) return text.replaceAll('[[MODULE_UNIT]]', '[[MODULE_UNIT NOT FOUND]]');
        let description = Tools.bullet(unit.description, 'markdown');
        description = Links.removeLinks(description);
        const tx = `Título:\n${unit.unit}\n\nConteúdos:\n${description}`;
        return tx;
    }

};
