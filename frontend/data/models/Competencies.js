const Competencies = {
    list: [],
    load() {
        if (!Program.id_program) {
            this.list = [];
            return;
        }
        Data.load('competencies', {
            "resource": "get_competencies",
            "id_program": Program.id_program,
        }).then(data => {
            if (data && data.competencies) {
                this.list = data.competencies;
            } else {
                this.list = [];
            }
            Data.loadedIncrement()
        }).catch(error => {
            console.error('Error loading:', error);
        });
    },
};
