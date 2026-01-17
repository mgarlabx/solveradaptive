const ExperienceUnits = {
    render() {
        const ModuleUnits = [];
        Module.units.forEach(unit => {

            let description = unit.description;
            description = Tools.bullet(description);
            description = Tools.parse(description);
            description = `<div class="curriculum-instructions">${description}</div>`;

            // Restore units from student storage
            let more = null;
            let storedUnits = Storage.get('units');
            if (!storedUnits) {
                storedUnits = [];
            }
            const storedUnit = storedUnits.find(u => u.id_unit === unit.id_unit);
            if (storedUnit) {
                more = storedUnit.content;
            }

            ModuleUnits.push({
                id_unit: unit.id_unit,
                title: unit.unit,
                description: description,
                more: more
            });
        });
        const cards = ModuleUnits.map((item, index) => {
            let moreSection = '';
            if (!item.more) {
                moreSection = `
                    <div class="generate" onclick="ExperienceUnits.generateUnitContent(${item.id_unit}, this)">
                        <span class="generate-icon">${Icons.generate}</span>
                        <span class="generate-label">Gerar conteúdo</span>
                    </div>
                  `;
            } else {
                let itemMore = item.more;
                itemMore = Tools.parse(itemMore);
                itemMore = itemMore.replaceAll('<p>&nbsp;</p>', '');
                moreSection = `
                    <div class="unit-more-toggle" onclick="ExperienceUnits.toggleMore(this)">
                        <span class="more-toggle-icon">${Icons.chevronDown}</span>
                        <span class="more-toggle-label">Ver detalhes</span>
                    </div>
                    <div class="unit-more-content" style="display: none;">
                        ${itemMore}
                    </div>
                  `

            }

            return `
                <div class="curriculum-card">
                    <div class="curriculum-number">${index + 1}</div>
                    <div class="curriculum-content">
                        <h3>${item.title}</h3>  
                        <p>${item.description}</p>
                        ${moreSection}
                        <div id="subject-header-prompt" onclick="ExperienceUnits.showPrompt(${item.id_unit})">
                            <div title="Ver prompt">${Icons.prompt}</div>
                        </div>
                    </div>
                </div>
            `;
        });
        return `<div class="curriculum-list">${cards.join('')}</div>`;
    },

    toggleMore(element) {
        const content = element.nextElementSibling;
        const label = element.querySelector('.more-toggle-label');

        if (content.style.display === 'none') {
            content.style.display = 'block';
            element.classList.add('expanded');
            label.textContent = 'Ocultar detalhes';
        } else {
            content.style.display = 'none';
            element.classList.remove('expanded');
            label.textContent = 'Ver detalhes';
        }
    },

    async generateUnitContent(id_unit, button) {
        const challenge = Storage.get('challenge');
        if (!challenge) {
            Notification.show('Ainda não há um desafio gerado para este módulo.', 'warning');
            return;
        }
        Tools.buttonSpinner.show(button);
        let content = '';
        try {
            const prompt = this.preparePrompt(id_unit);
            content = await Ai.fetch(prompt, 1);
        } finally {
            let units = Storage.get('units');
            if (units) {
                const unitIndex = units.findIndex(u => u.id_unit === id_unit);
                if (unitIndex !== -1) {
                    units[unitIndex].content = content;
                } else {
                    units.push({ id_unit: id_unit, content: content });
                }
            } else {
                units = [{ id_unit: id_unit, content: content }];
            }
            Storage.set('units', units);
            Section.select('experience_units');
            Tools.buttonSpinner.hide(button);
        }
    },

    // Prompt para gerar automaticamente a apostila personalizada de cada unidade
    preparePrompt(id_unit) {
        let n_words = 300; // número base de palavras texto adicional
        if (Student.level_cognitive == 2) {
            n_words = Math.floor(n_words * 1.2);
        } else if (Student.level_cognitive == 3) {
            n_words = Math.floor(n_words * 1.5);
        }
        const WORDS = n_words;
        const CHARACTERS = Math.floor(n_words * 7.5); // média de 7.5 caracteres por palavra

        let prompt = Prompt.getPromptByPart('experience_units_more', id_unit);
        prompt = prompt.replaceAll('[[WORDS]]', WORDS);
        prompt = prompt.replaceAll('[[CHARACTERS]]', CHARACTERS);

        return prompt;
    },

    showPrompt(id_unit) {
        const promptText = this.preparePrompt(id_unit);
        Prompt.show(promptText, `Prompt - Unidade ${id_unit}`);
    }

}
