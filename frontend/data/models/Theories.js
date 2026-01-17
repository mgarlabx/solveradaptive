const Theories = {
    list: [],
    load() {
        if (!Program.id_program) {
            this.list = [];
            return;
        }
        Data.load('theories', {
            "resource": "get_theories",
            "id_program": Program.id_program,
        }).then(data => {
            if (data && data.theories) {
                this.list = data.theories;
                Program.theories_id = this.list.map(a => `- ${a.theory} (ID: ${a.id_theory})`).join('\n');
            } else {
                this.list = [];
            }
            Data.loadedIncrement()
        }).catch(error => {
            console.error('Error loading:', error);
        });
    },
};
