const ExperienceHome = {

    render() {
        const moduleName = Module.module || 'Módulo não selecionado';
        const moduleSummary = Module.summary || 'Descrição não disponível.';
        
        return `
            <div class="experience-home-container">
                
                <!-- Seção 1: Nome do Módulo -->
                <section class="experience-home-section experience-home-hero">
                    <h1 class="experience-home-hero-title">${moduleName}</h1>
                </section>

                <!-- Seção 2: Descrição do Módulo -->
                <section class="experience-home-section experience-home-summary">
                    <div class="experience-home-summary-icon">${Icons.module}</div>
                    <p class="experience-home-summary-text">${moduleSummary}</p>
                </section>

                <!-- Seção 3: Desafio do Módulo -->
                ${this.renderChallenge()}

                <!-- Seção 4: Mídia (Infográfico e Podcast) -->
                <section class="experience-home-section experience-home-media">
                    <div class="experience-home-section-header">
                        <h2 class="experience-home-section-title">
                            <span class="experience-home-section-icon">${Icons.infographic}</span>
                            Recursos multimídia
                        </h2>
                    </div>
                    <div class="experience-home-media-grid">
                        ${this.renderInfographic()}
                        ${this.renderPodcast()}
                    </div>
                </section>

                <!-- Seção 5: Indicadores Interativos -->
                <section class="experience-home-section experience-home-interactive">
                    <div class="experience-home-section-header">
                        <h2 class="experience-home-section-title">
                            <span class="experience-home-section-icon">${Icons.flashcards}</span>
                            Experiências interativas
                        </h2>
                    </div>
                    <div class="experience-home-interactive-grid">
                        ${this.renderInteractiveStats()}
                    </div>
                </section>

                <!-- Seção 6: Indicadores do Módulo -->
                <section class="experience-home-section experience-home-stats">
                    <div class="experience-home-section-header">
                        <h2 class="experience-home-section-title">
                            <span class="experience-home-section-icon">${Icons.unit}</span>
                            Conteúdos do módulo
                        </h2>
                    </div>
                    <div class="experience-home-stats-grid">
                        ${this.renderModuleStats()}
                    </div>
                </section>

            </div>
        `;
    },

    renderChallenge() {
        const challengeDescription = Storage.get('challenge');
        const challengeTitle = Module.challenge;
        
        if (!challengeDescription || !challengeTitle) {
            return '';
        }

        // Processa a descrição para remover quebras de linha extras e formatar
        let description = challengeDescription.replace(/\n/g, ' ').trim();
        // Limita o tamanho da descrição para preview
        if (description.length > 250) {
            description = description.substring(0, 250) + '...';
        }

        return `
            <section class="experience-home-section experience-home-challenge" onclick="Section.select('experience_challenge')">
                <div class="experience-home-challenge-icon">${Icons.challenge}</div>
                <div class="experience-home-challenge-content">
                    <h3 class="experience-home-challenge-title">Desafio: ${challengeTitle}</h3>
                    <p class="experience-home-challenge-description">${description}</p>
                    <div class="experience-home-challenge-action">
                        <span class="experience-home-challenge-action-icon">${Icons.arrow}</span>
                        <span class="experience-home-challenge-action-text">Ver desafio completo</span>
                    </div>
                </div>
            </section>
        `;
    },

    renderInfographic() {
        const infographic = Storage.get('infographic');
        
        if (!infographic) {
            return `
                <div class="experience-home-media-card experience-home-media-empty" onclick="Section.select('experience_infographic')">
                    <div class="experience-home-media-icon">${Icons.infographic}</div>
                    <span class="experience-home-media-label">Infográfico</span>
                    <span class="experience-home-media-status">Não gerado</span>
                    <div class="experience-home-media-action">Clique para gerar</div>
                </div>
            `;
        }

        const infographicUrl = `${Settings.backendPath}infographics/${infographic.id_file}`;
        return `
            <div class="experience-home-media-card experience-home-media-filled" onclick="Section.select('experience_infographic')">
                <div class="experience-home-media-preview">
                    <img src="${infographicUrl}?v=${Date.now()}" alt="Infográfico">
                </div>
                <div class="experience-home-media-overlay">
                    <span class="experience-home-media-label">Infográfico</span>
                    <span class="experience-home-media-view">Ver completo</span>
                </div>
            </div>
        `;
    },

    renderPodcast() {
        const podcast = Storage.get('podcast');
        
        if (!podcast) {
            return `
                <div class="experience-home-media-card experience-home-media-empty" onclick="Section.select('experience_podcast')">
                    <div class="experience-home-media-icon">${Icons.podcast}</div>
                    <span class="experience-home-media-label">Podcast</span>
                    <span class="experience-home-media-status">Não gerado</span>
                    <div class="experience-home-media-action">Clique para gerar</div>
                </div>
            `;
        }

        const podcastUrl = `${Settings.backendPath}podcasts/${podcast.id_file}`;
        return `
            <div class="experience-home-media-card experience-home-media-filled experience-home-podcast">
                <div class="experience-home-podcast-visual">
                    <div class="experience-home-podcast-visual-icon">${Icons.podcast}</div>
                    <div class="experience-home-podcast-info">
                        <span class="experience-home-media-label">Podcast</span>
                        <span class="experience-home-podcast-status">Disponível</span>
                    </div>
                </div>
                <div class="experience-home-podcast-player">
                    <audio controls class="experience-home-audio">
                        <source src="${podcastUrl}?v=${Date.now()}" type="audio/mpeg">
                        Seu navegador não suporta o elemento de áudio.
                    </audio>
                </div>
                <div class="experience-home-podcast-link" onclick="Section.select('experience_podcast')">
                    Ver transcrição completa
                </div>
            </div>
        `;
    },

    renderInteractiveStats() {
        const flashcards = Storage.get('flashcards');
        const quizzes = Storage.get('quizzes');
        
        const stats = [
            { 
                label: 'Flashcards', 
                count: flashcards ? flashcards.length : '—',
                icon: Icons.flashcards,
                action: "Section.select('experience_flashcards')",
                available: !!flashcards
            },
            { 
                label: 'Questões', 
                count: quizzes ? quizzes.length : '—',
                icon: Icons.quizzes,
                action: "Section.select('experience_quizzes')",
                available: !!quizzes
            },
            { 
                label: 'Chatbot', 
                count: '∞',
                icon: Icons.chatbot,
                action: "Section.select('experience_chatbot')",
                available: true
            }
        ];

        return stats.map((stat, index) => `
            <div class="experience-home-interactive-card ${stat.available ? 'available' : 'unavailable'}" 
                 onclick="${stat.action}" 
                 style="animation-delay: ${index * 0.1}s">
                <div class="experience-home-interactive-icon">${stat.icon}</div>
                <div class="experience-home-interactive-content">
                    <span class="experience-home-interactive-label">${stat.label}</span>
                    <span class="experience-home-interactive-number">${stat.count}</span>
                </div>
                <div class="experience-home-interactive-glow"></div>
            </div>
        `).join('');
    },

    renderModuleStats() {
        const stats = [
            { 
                label: 'Unidades', 
                count: Module.units?.length || 0, 
                icon: Icons.unit,
                action: "Section.select('experience_units')"
            },
            { 
                label: 'Autores', 
                count: Module.authors?.length || 0, 
                icon: Icons.author,
                action: "Section.select('experience_author')"
            },
            { 
                label: 'Teorias', 
                count: Module.theories?.length || 0, 
                icon: Icons.theory,
                action: "Section.select('experience_theory')"
            },
            { 
                label: 'Glossário', 
                count: Module.glossary?.length || 0, 
                icon: Icons.glossary,
                action: "Section.select('experience_glossary')"
            }
        ];

        return stats.map((stat, index) => `
            <div class="experience-home-stat-card" onclick="${stat.action}" style="animation-delay: ${index * 0.1}s">
                <div class="experience-home-stat-icon">${stat.icon}</div>
                <div class="experience-home-stat-content">
                    <span class="experience-home-stat-label">${stat.label}</span>
                    <span class="experience-home-stat-number">${stat.count}</span>
                </div>
                <div class="experience-home-stat-glow"></div>
            </div>
        `).join('');
    },

    // Create button to generate dynamic content
    generateButton(part) {
        const iconPart = part.replace('experience_', '');
        const label = this.getPartLabel(part);
        const labelLower = label.toLowerCase();
        return `
                <div class="dynamic-empty">
                    <div class="dynamic-empty-icon">${Icons[iconPart]}</div>
                    <h3>Ainda não há ${labelLower} para este módulo.</h3>
                    <p>Clique no botão abaixo para gerar o conteúdo.</p>
                    <div class="generate" onclick="ExperienceHome.generate('${part}')">
                        <span class="generate-icon">${Icons.generate}</span>
                        <span class="generate-label">Gerar ${label}</span>
                    </div>
                </div>
            `;
    },

    // Get label for each part
    getPartLabel(part) {
        const labels = {
            experience_challenge: 'Desafio',
            experience_flashcard: 'Flashcards',
            experience_flashcards: 'Flashcards',
            experience_quiz: 'Questões',
            experience_quizzes: 'Questões',
            experience_podcast: 'Podcast',
            experience_infographic: 'Infográfico'
        };
        return labels[part] || part;
    },

    async generate(part) {
        const button = document.querySelector('.generate');
        Tools.buttonSpinner.show(button);
        let content = '';
        try {
            if (part === 'experience_challenge') {
                content = await ExperienceChallenge.generate();
            } else if (part === 'experience_flashcards') {
                content = await ExperienceFlashcards.generate();
            } else if (part === 'experience_quizzes') {
                content = await ExperienceQuizzes.generate();
            } else if (part === 'experience_podcast') {
                content = await ExperiencePodcast.generate();
            } else if (part === 'experience_infographic') {
                content = await ExperienceInfographic.generate();
            }
        } finally { 
            Storage.set(part, content);
            Section.select(part);
            Tools.buttonSpinner.hide(button);
        }
    },

}
