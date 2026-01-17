const ExperienceInfographic = {
    render() {
        const challenge = Storage.get('challenge');
        if (!challenge) {
            Notification.show('Ainda não há um desafio gerado para este módulo.', 'warning');
            return '';
        }
        const infographic = Storage.get('infographic');
        if (!infographic) return ExperienceHome.generateButton('experience_infographic');

        const infographicUrl = `${Settings.backendPath}infographics/${infographic.id_file}`;

        return `
            <div class="dynamic-media">
                <img src="${infographicUrl}?v=${Date.now()}" alt="Infográfico" style="max-width: 100%; height: auto;">
            </div>
            ${Tools.thumbsUpDown.render()}
        `;
    },

    async generate() {
        const body = {
            input: Module.promptInfographic,
            id_student: Student.id_student,
            id_module: Module.id_module
        };
        const requestOptions = {
            method: "POST",
            body: JSON.stringify(body)
        };
        const response = await fetch(`${Settings.backendPath}index_infographic.php`, requestOptions);
        const data = await response.json();
        return data;
    }
}
