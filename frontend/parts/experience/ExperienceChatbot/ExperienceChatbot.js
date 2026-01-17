const ExperienceChatbot = {
    render() {
        this.initChatbot();

        return `
            <div id="chat-container"></div>
            ${Tools.thumbsUpDown.render()}
        `;
    },
    async initChatbot() {

        try {

            // Busca o client_secret do backend
            const response = await fetch(`${Settings.backendPath}index_chatbot.php`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    id_module: Module.id_module,
                    id_student: Student.id_student,
                    instructions: Module.promptChatbot,
                })
            });

            if (!response.ok) {
                throw new Error('Erro ao obter credenciais do chatbot');
            }

            const data = await response.json();
            const clientSecret = data.client_secret;

            // Aguarda o container estar disponível no DOM
            setTimeout(() => {
                this.loadChatkit(clientSecret);
            }, 100);

        } catch (error) {
            console.error('Erro ao inicializar chatbot:', error);
            const container = document.getElementById('chat-container');
            if (container) {
                container.innerHTML = `
                    <div class="chatbot-error">
                        ${Icons.alertCircle}
                        <p>Erro ao carregar o chatbot. Tente novamente mais tarde.</p>
                    </div>
                `;
            }
        }
    },

    loadChatkit(clientSecret) {
        const container = document.getElementById('chat-container');
        if (!container) return;


        // Construir perguntas iniciais de forma segura
        const initQuestions = [
            'O que eu tenho que fazer?',
            'Qual é o desafio deste módulo?',
            'Pode me dar um resumo do conteúdo?',
        ];
        // Adicionar perguntas sobre autores e teorias 
        initQuestions.push(`Quem é ${Module.authors[0].name}?`);
        initQuestions.push(`Explique a ${Module.theories[0].theory}?`);

        const prompts = initQuestions.map(question => ({
            icon: 'circle-question',
            label: String(question),
            prompt: String(question)
        }));

        const options = {
            api: { getClientSecret: () => Promise.resolve(clientSecret) },
            locale: 'pt-BR',
            theme: { colorScheme: 'light' }, //https://platform.openai.com/docs/guides/chatkit-themes
            composer: { placeholder: 'Faça a sua questão...' },
            startScreen: {
                greeting: 'Exemplos de perguntas para você começar:',
                prompts: prompts,
            }
        };

        const chatkit = document.createElement('openai-chatkit');
        chatkit.setOptions(options);
        container.appendChild(chatkit);
    },
}
