const Links = {

    replaceLinks(text) {
        if (!text) return text;

        // Regex para encontrar padrões [[TIPO: Nome, ID: número]]
        const pattern = /\[\[(AUTHOR|THEORY|GLOSSARY):\s*([^,]+),\s*ID:\s*(\d+)\]\]/g;

        return text.replace(pattern, (match, type, caption, id) => {
            caption = caption.trim();
            const dataType = type.toLowerCase();

            // Criar link clicável com atributos data
            return `<a href="#" class="reference-link" data-type="${dataType}" data-caption="${caption}" data-id="${id}">${caption}</a>`;
        });
    },


    removeLinks(text) {
        if (!text) return text;

        // Regex para encontrar padrões [[TIPO: Nome, ID: número]]
        const pattern = /\[\[(AUTHOR|THEORY|GLOSSARY):\s*([^,]+),\s*ID:\s*(\d+)\]\]/g;

        return text.replace(pattern, (match, type, caption, id) => {
            return caption.trim();
        });
    },

    showReferenceModal(type, caption, targetElement, id) {

        let item = null;
        let title = '';
        let subtitle = '';
        let content = '';

        // Buscar o item na lista apropriada pelo ID
        if (type === 'author') {
            item = Authors.list.find(p => p.id_author === parseInt(id));
            title = item.name;
            content = item.biography;
            
            // Montar subtitle com birth_year, death_year e country
            if (item) {
                const birth = item.birth_year || '';
                const death = item.death_year || '';
                const country = item.country || '';
                
                if (birth || death || country) {
                    const years = birth && death ? `${birth}-${death}` : (birth || death);
                    subtitle = years && country ? `${years} (${country})` : (years || country);
                }
            }
        } else if (type === 'theory') {
            item = Theories.list.find(t => t.id_theory === parseInt(id));
            title = item.theory;
            content = item.description;
        } else if (type === 'glossary') {
            item = Glossary.list.find(g => g.id_glossary === parseInt(id));
            title = item ? item.caption_glossary : caption;
            content = item && item.summary ? item.summary : 'Informação não encontrada.';
        }

        // Criar ou obter modal
        let modal = document.getElementById('reference-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'reference-modal';
            modal.className = 'reference-modal';
            modal.innerHTML = `
                <div class="reference-modal-content">
                    <div class="reference-modal-arrow"></div>
                    <div class="reference-modal-header">
                        <div>
                            <h3 id="reference-modal-title"></h3>
                            <p id="reference-modal-subtitle" class="reference-modal-subtitle"></p>
                        </div>
                    </div>
                    <div id="reference-modal-body" class="reference-modal-body"></div>
                </div>
            `;
            document.body.appendChild(modal);

            // Fechar quando o mouse sair do modal
            modal.addEventListener('mouseleave', () => {
                modal.style.display = 'none';
            });
        }

        // Atualizar conteúdo
        document.getElementById('reference-modal-title').textContent = title;
        const subtitleElement = document.getElementById('reference-modal-subtitle');
        if (subtitle) {
            subtitleElement.textContent = subtitle;
            subtitleElement.style.display = 'block';
        } else {
            subtitleElement.style.display = 'none';
        }
        const modalBody = document.getElementById('reference-modal-body');
        modalBody.innerHTML = Tools.parse(content || 'Informação não disponível.');
        
        // Anexar event listeners aos links dentro do modal
        this.attachReferenceLinks(modalBody);
        
        // Posicionar o balão próximo ao elemento clicado
        if (targetElement) {
            const rect = targetElement.getBoundingClientRect();
            const modalContent = modal.querySelector('.reference-modal-content');
            const arrow = modal.querySelector('.reference-modal-arrow');
            
            modal.style.display = 'block';
            
            // Aguardar renderização para obter dimensões
            setTimeout(() => {
                const modalRect = modalContent.getBoundingClientRect();
                const arrowSize = 12;
                
                // Posicionar acima do elemento
                let top = rect.top - modalRect.height - arrowSize;
                let left = rect.left + (rect.width / 2) - (modalRect.width / 2);
                
                // Ajustar se sair da tela pela direita
                if (left + modalRect.width > window.innerWidth - 20) {
                    left = window.innerWidth - modalRect.width - 20;
                }
                
                // Ajustar se sair da tela pela esquerda
                if (left < 20) {
                    left = 20;
                }
                
                // Ajustar se sair da tela pelo topo
                if (top < 20) {
                    top = 20;
                }
                
                // Posicionar seta
                const arrowLeft = rect.left + (rect.width / 2) - left - arrowSize;
                arrow.style.left = arrowLeft + 'px';
                
                modalContent.style.top = top + 'px';
                modalContent.style.left = left + 'px';
                
                // Scroll no topo
                document.getElementById('reference-modal-body').scrollTop = 0;
            }, 0);
        }
    },

    attachReferenceLinks(container) {
        // Adicionar eventos aos links de referência dentro de um container
        const links = container.querySelectorAll('.reference-link');
        links.forEach(link => {
            // Exibir modal ao passar o mouse
            link.addEventListener('mouseenter', (e) => {
                const type = link.dataset.type;
                const caption = link.dataset.caption;
                const id = link.dataset.id;
                this.showReferenceModal(type, caption, link, id);
            });

            // Fechar modal ao sair do link
            link.addEventListener('mouseleave', (e) => {
                const modal = document.getElementById('reference-modal');
                if (modal) {
                    // Verificar se o mouse está indo para o modal
                    const relatedTarget = e.relatedTarget;
                    if (!relatedTarget || !modal.contains(relatedTarget)) {
                        modal.style.display = 'none';
                    }
                }
            });

            // Prevenir navegação no click
            link.addEventListener('click', (e) => {
                e.preventDefault();
            });
        });
    }
};
