const Section = {

    option: 0,
    container: document.getElementById('section-container'),
    title: "",
    icon: "",
    content: "",
    buttons: [],
    lastButton: ['curriculum_home', 'experience_home'],

    show(option) {

        if (Data.loadCount < 13) {
            Notification.show('Os dados ainda não foram carregados. Aguarde um pouco mais ...', 'error');
            return;
        }

        this.option = option;

        Home.close();

        this.container.style.display = 'block';

        if (option == 0) {
            this.title = "Currículo de Referência";
            this.icon = Icons.curriculum;
            this.buttons = [
                ['button', 'Visão geral', Icons.home, "Section.select('curriculum_home')"],
                ['separator'],
                ['button', 'Competências', Icons.competency, "Section.select('curriculum_competency')"],
                ['button', 'Módulos', Icons.module, "Section.select('curriculum_module')"],
                ['button', 'Desafios', Icons.challenge, "Section.select('curriculum_challenge')"],
                ['separator'],
                ['button', 'Autores', Icons.author, "Section.select('curriculum_author')"],
                ['button', 'Teorias', Icons.theory, "Section.select('curriculum_theory')"],
                ['button', 'Glossário', Icons.glossary, "Section.select('curriculum_glossary')"],
                ['separator'],
                ['button', 'Unidades', Icons.unit, "Section.select('curriculum_units')"],
            ];

        } else if (option == 1) {
            this.title = "Experiência Adaptativa";
            this.icon = Icons.experience;
            this.buttons = [
                ['button', 'Visão geral', Icons.home, "Section.select('experience_home')"],
                ['separator'],
                ['button', 'Desafio', Icons.challenge, "Section.select('experience_challenge')"],
                ['separator'],
                ['button', 'Autores', Icons.author, "Section.select('experience_author')"],
                ['button', 'Teorias', Icons.theory, "Section.select('experience_theory')"],
                ['button', 'Glossário', Icons.glossary, "Section.select('experience_glossary')"],
                ['separator'],
                ['button', 'Unidades', Icons.unit, "Section.select('experience_units')"],
                ['separator'],
                ['button', 'Flashcards', Icons.flashcards, "Section.select('experience_flashcards')"],
                ['button', 'Questões', Icons.quizzes, "Section.select('experience_quizzes')"],
                ['button', 'Podcast', Icons.podcast, "Section.select('experience_podcast')"],
                ['button', 'Infográfico', Icons.infographic, "Section.select('experience_infographic')"],
                ['button', 'Chatbot', Icons.chatbot, "Section.select('experience_chatbot')"],
            ];
        }

        const tx = `
            <section class="section-header">
                <div class="section-header-content">
                    <div class="section-header-icon">${this.icon}</div>
                    <div class="section-header-title">${this.title}</div>
                </div>
                <button class="section-header-close" id="close-section" onclick="Section.close()">${Icons.close}</button>
            </section>
            <section class="section-toolbar">${this.toolbarShow()}</section>
        `;
        this.container.innerHTML = tx;
        if (this.option == 1 && !Module.id_module) {
            Module.id_module = Modules.list[0].id_module;
            Module.load();
        }
        this.select(this.lastButton[this.option]);
    },

    close() {
        this.container.style.display = 'none';
        Home.show();
    },

    toolbarShow() {
        let toolbarHTML = '';
        this.buttons.forEach(btn => {
            btn.type = btn[0];
            btn.title = btn[1];
            btn.icon = btn[2];
            btn.onclick = btn[3];
            if (btn.type === 'button') {
                toolbarHTML += `
                    <button class="toolbar-btn" data-tooltip="${btn.title}" onclick="${btn.onclick}">
                        ${btn.icon}
                    </button>
                `;
            } else if (btn.type === 'separator') {
                toolbarHTML += `<div class="toolbar-separator"></div>`;
            }
        });
        let tx = `
            <div class="toolbar-container">
                ${toolbarHTML}  
            </div>`;
        if (this.option == 1) {
            const currentModule = Modules.list.find(m => m.id_module === Module.id_module) || Modules.list[0];
            const currentIndex = Modules.list.findIndex(m => m.id_module === Module.id_module);
            let selector = '<div id="module-selector">';
            selector += '<label>Módulo:</label>';
            selector += `<button id="module-selector-btn" onclick="Section.openModuleModal()">`;
            selector += `<span>${currentIndex + 1} - ${currentModule.module}</span>`;
            selector += Icons.chevronDownSmall;
            selector += '</button>';
            selector += '</div>';
            tx += selector;
        }
        tx += `
            <div id="subject-container">
                <div id="subject-header">
                    <div id="subject-header-icon"></div>
                    <div id="subject-header-title"></div>
                    <div id="subject-header-prompt" onclick="Section.showPrompt()">${Icons.prompt}</div>
                    <div id="subject-header-trash" onclick="Section.delete()">${Icons.trash}</div>
                </div>
                <div id="subject-content"></div>
            </div>
        `;
        return tx;
    },

    select(part) {
        this.lastButton[this.option] = part;
        const index = this.buttons.findIndex(button =>
            button[0] === 'button' && button[3] === `Section.select('${part}')`
        );
        const button = this.buttons[index];
        const title = button[1];
        const icon = button[2];
        const content = this.getPart(part);

        document.getElementById('subject-header-icon').innerHTML = icon;
        document.getElementById('subject-header-title').innerText = title;
        document.getElementById('subject-content').innerHTML = content;

        // Anexar event listeners dos links de referência
        setTimeout(() => {
            const container = document.getElementById('subject-content');
            if (typeof Links !== 'undefined' && Links.attachReferenceLinks) {
                Links.attachReferenceLinks(container);
            }
            // Anexar event listeners dos botões de thumbs up/down
            if (typeof Tools !== 'undefined' && Tools.thumbsUpDown && Tools.thumbsUpDown.attachEventListeners) {
                Tools.thumbsUpDown.attachEventListeners();
            }
        }, 0);

        // Preparar o prompt
        const prompt = Prompt.getPromptByPart(part);

        // Exibir ou ocultar o prompt e o ícone de lixeira        
        document.getElementById('subject-header-prompt').style.display = 'none';
        if (prompt && prompt.trim() !== '') {
            document.getElementById('subject-header-prompt').style.display = 'block';
        }

        document.getElementById('subject-header-trash').style.display = 'none';
        if (this.option === 1) {
            if (part === 'experience_challenge' || Storage.get('challenge')) {
                document.getElementById('subject-header-trash').style.display = 'block';
            } else if (part === 'experience_units' || Storage.get('units')) {
                document.getElementById('subject-header-trash').style.display = 'block';
            } else if (part === 'experience_flashcards' || Storage.get('flashcards')) {
                document.getElementById('subject-header-trash').style.display = 'block';
            } else if (part === 'experience_quizzes' || Storage.get('quizzes')) {
                document.getElementById('subject-header-trash').style.display = 'block';
            } else if (part === 'experience_podcast' || Storage.get('podcast')) {
                document.getElementById('subject-header-trash').style.display = 'block';
            } else if (part === 'experience_infographic' || Storage.get('infographic')) {
                document.getElementById('subject-header-trash').style.display = 'block';
            }
        }

        // Scroll to top of window
        window.scrollTo(0, 0);
    },

    getPart(part) {

        if (part == 'curriculum_home')
            return CurriculumHome.render();
        else if (part == 'curriculum_competency')
            return CurriculumCompetency.render();
        else if (part == 'curriculum_module')
            return CurriculumModule.render();
        else if (part == 'curriculum_challenge')
            return CurriculumChallenge.render();
        else if (part == 'curriculum_author')
            return CurriculumAuthor.render();
        else if (part == 'curriculum_theory')
            return CurriculumTheory.render();
        else if (part == 'curriculum_glossary')
            return CurriculumGlossary.render();
        else if (part == 'curriculum_units')
            return CurriculumUnits.render();

        else if (part == 'experience_home')
            return ExperienceHome.render();
        else if (part == 'experience_challenge')
            return ExperienceChallenge.render();
        else if (part == 'experience_author')
            return ExperienceAuthor.render();
        else if (part == 'experience_theory')
            return ExperienceTheory.render();
        else if (part == 'experience_glossary')
            return ExperienceGlossary.render();
        else if (part == 'experience_units')
            return ExperienceUnits.render();
        else if (part == 'experience_flashcards')
            return ExperienceFlashcards.render();
        else if (part == 'experience_quizzes')
            return ExperienceQuizzes.render();
        else if (part == 'experience_podcast')
            return ExperiencePodcast.render();
        else if (part == 'experience_infographic')
            return ExperienceInfographic.render();
        else if (part == 'experience_chatbot')
            return ExperienceChatbot.render();

        return `<p>Content not found.</p>`;

    },

    moduleChange(id_module) {
        Module.id_module = parseInt(id_module);
        Module.load();
        this.select(this.lastButton[this.option]);
    },

    openModuleModal() {
        const modalHtml = `
            <div id="module-selector-modal" class="module-selector-modal" onclick="Section.closeModuleModal(event)">
                <div class="module-selector-modal-content" onclick="event.stopPropagation()">
                    <div class="module-selector-modal-header">
                        <h2>Selecione um módulo</h2>
                        <button class="module-selector-close-btn" onclick="Section.closeModuleModal()">
                            ${Icons.close}
                        </button>
                    </div>
                    <div class="module-selector-cards">
                        ${Modules.list.map((module, index) => `
                            <div class="module-selector-card ${module.id_module === Module.id_module ? 'active' : ''}" 
                                 onclick="Section.selectModuleFromModal('${module.id_module}')">
                                <div class="module-selector-card-number">${index + 1}</div>
                                <div class="module-selector-card-info">
                                    <h3>${module.module}</h3>
                                    <span class="module-selector-id">(id_module: ${module.id_module})</span>
                                </div>
                                <div class="module-selector-card-check">
                                    ${Icons.checkmark}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        setTimeout(() => {
            document.getElementById('module-selector-modal').classList.add('show');
        }, 10);
    },

    closeModuleModal(event) {
        const modal = document.getElementById('module-selector-modal');
        if (!modal) return;
        if (event && event.target !== modal) return;
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    },

    selectModuleFromModal(id_module) {
        this.moduleChange(id_module);
        this.closeModuleModal();
        this.updateModuleSelectorButton();
    },

    updateModuleSelectorButton() {
        const btn = document.getElementById('module-selector-btn');
        if (!btn) return;
        const currentModule = Modules.list.find(m => m.id_module === Module.id_module) || Modules.list[0];
        const currentIndex = Modules.list.findIndex(m => m.id_module === Module.id_module);
        btn.innerHTML = `<span>${currentIndex + 1} - ${currentModule.module}</span>${Icons.chevronDownSmall}`;
    },

    showPrompt() {
        const part = this.lastButton[this.option];
        const prompt = Prompt.getPromptByPart(part);
        Prompt.show(prompt);
    },

    delete() {
        const part = this.lastButton[this.option];
        if (!confirm('Tem certeza que deseja apagar os dados salvos desta parte? Esta ação não pode ser desfeita.')) return;
        Storage.del(part);
        this.select(part);
    },



};