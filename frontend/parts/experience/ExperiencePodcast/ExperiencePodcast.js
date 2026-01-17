const ExperiencePodcast = {
    render() {
        const challenge = Storage.get('challenge');
        if (!challenge) {
            Notification.show('Ainda não há um desafio gerado para este módulo.', 'warning');
            return '';
        }

        const podcast = Storage.get('podcast');
        if (!podcast) return ExperienceHome.generateButton('experience_podcast');

        const podcastUrl = `${Settings.backendPath}podcasts/${podcast.id_file}`;

        return `
            <div class="dynamic-media">
                <audio controls class="podcast-audio">
                    <source src="${podcastUrl}?v=${Date.now()}" type="audio/mpeg">
                    Seu navegador não suporta o elemento de áudio.
                </audio>
            </div>
            <div class="podcast-transcript">
                <h4 class="podcast-transcript-title">Transcrição do Podcast</h4>
                <div id="podcast-text" class="podcast-text">${podcast.content}</div>
            </div>
            ${Tools.thumbsUpDown.render()}

        `;

    },

    async generate() {
        const body = {
            input: Module.promptPodcast,
            id_student: Student.id_student,
            id_module: Module.id_module
        };
        const requestOptions = {
            method: "POST",
            body: JSON.stringify(body)
        };
        const response = await fetch(`${Settings.backendPath}index_podcast.php`, requestOptions);
        const data = await response.json();
        return data;
    },
}
