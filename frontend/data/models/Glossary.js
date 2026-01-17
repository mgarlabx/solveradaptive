const Glossary = {
    list: [],
    load() {
        if (!Program.id_program) {
            this.list = [];
            return;
        }
        Data.load('glossary', {
            "resource": "get_glossary",
            "id_program": Program.id_program,
        }).then(data => {
            if (data && data.glossary) {
                this.list = data.glossary;
                Program.glossary_id = this.list.map(a => `- ${a.caption_glossary} (ID: ${a.id_glossary})`).join('\n');
            } else {
                this.list = [];
            }
            Data.loadedIncrement()
        }).catch(error => {
            console.error('Error loading:', error);
        });
    },
};
