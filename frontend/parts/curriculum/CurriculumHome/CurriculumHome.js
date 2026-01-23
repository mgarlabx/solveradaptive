const CurriculumHome = {

    render() {
        const programName = Program.name || 'Curso não selecionado';
        const programSummary = Program.summary || 'Descrição não disponível.';
        
        return `
            <div class="curriculum-home-container">
                
                <!-- Seção 1: Nome do Curso -->
                <section class="curriculum-home-section curriculum-home-hero">
                    <h1 class="curriculum-home-hero-title">${programName}</h1>
                </section>

                <!-- Seção 2: Descrição do Curso -->
                <section class="curriculum-home-section curriculum-home-summary">
                    <div class="curriculum-home-summary-icon">${Icons.book}</div>
                    <p class="curriculum-home-summary-text">${programSummary}</p>
                </section>

                <!-- Seção 3: Gráfico de Módulos -->
                <section class="curriculum-home-section curriculum-home-chart">
                    <div class="curriculum-home-section-header">
                        <h2 class="curriculum-home-section-title">
                            <span class="curriculum-home-section-icon">${Icons.module}</span>
                            Módulos do curso
                        </h2>
                    </div>
                    <div class="curriculum-home-chart-container" onclick="Section.select('module')">
                        ${this.renderChart()}
                    </div>
                </section>

                <!-- Seção 4: Indicadores -->
                <section class="curriculum-home-section curriculum-home-stats">
                    <div class="curriculum-home-section-header">
                        <h2 class="curriculum-home-section-title">
                            <span class="curriculum-home-section-icon">${Icons.competency}</span>
                            Conteúdos do curso
                        </h2>
                    </div>
                    <div class="curriculum-home-stats-grid">
                        ${this.renderStats()}
                    </div>
                </section>

            </div>
        `;
    },

    renderChart() {
        const modules = Modules.list || [];
        if (modules.length === 0) {
            return '<div class="curriculum-home-chart-empty">Nenhum módulo disponível</div>';
        }

        const maxHours = Math.max(...modules.map(m => m.hours || 1));
        
        const bars = modules.map((module, index) => {
            const title = module.module;
            const hours = module.hours;
            const heightPercent = maxHours > 0 ? (hours / maxHours) * 100 : 0;
            
            return `
                <div class="curriculum-home-bar-wrapper"
                     onmouseenter="CurriculumHome.showModuleName('${title.replace(/'/g, "\\'")}')"
                     onmouseleave="CurriculumHome.hideModuleName()">
                    <div class="curriculum-home-bar" style="height: ${heightPercent}%">
                        <span class="curriculum-home-bar-value">${hours}h</span>
                    </div>
                    <span class="curriculum-home-bar-label">M${index + 1}</span>
                </div>
            `;
        }).join('');

        return `
            <div class="curriculum-home-chart-bars">
                ${bars}
            </div>
            <div class="curriculum-home-module-name" id="curriculum-home-module-name"></div>
        `;
    },

    showModuleName(name) {
        const el = document.getElementById('curriculum-home-module-name');
        if (el) {
            el.textContent = name;
            el.classList.add('visible');
        }
    },

    hideModuleName() {
        const el = document.getElementById('curriculum-home-module-name');
        if (el) {
            el.classList.remove('visible');
        }
    },

    renderStats() {
        const stats = [
            { 
                label: 'Competências', 
                count: Competencies.list?.length || 0, 
                icon: Icons.competency,
                action: "Section.select('curriculum_competency')"
            },
            { 
                label: 'Unidades', 
                count: Units.list?.length || 0, 
                icon: Icons.unit,
                action: "Section.select('curriculum_unit')"
            },
            { 
                label: 'Autores', 
                count: Authors.list?.length || 0, 
                icon: Icons.author,
                action: "Section.select('curriculum_author')"
            },
            { 
                label: 'Teorias', 
                count: Theories.list?.length || 0, 
                icon: Icons.theory,
                action: "Section.select('curriculum_theory')"
            },
            { 
                label: 'Glossário', 
                count: Glossary.list?.length || 0, 
                icon: Icons.glossary,
                action: "Section.select('curriculum_glossary')"
            }
        ];

        return stats.map((stat, index) => `
            <div class="curriculum-home-stat-card" onclick="${stat.action}" style="animation-delay: ${index * 0.1}s">
                <div class="curriculum-home-stat-icon">${stat.icon}</div>
                <div class="curriculum-home-stat-content">
                    <span class="curriculum-home-stat-label">${stat.label}</span>
                    <span class="curriculum-home-stat-number">${stat.count}</span>
                </div>
                <div class="curriculum-home-stat-glow"></div>
            </div>
        `).join('');
    },

    list(rows) {
        const cards = rows.map((item, index) => `
            <div class="curriculum-card">
                <div class="curriculum-number">${index + 1}</div>
                <div class="curriculum-content">
                    <h3>${item.title}</h3>  
                    <p>${item.description}</p>
                </div>
            </div>
        `);
        const html = `<div class="curriculum-list">${cards.join('')}</div>`;
        
        return html;
        
    }
}
