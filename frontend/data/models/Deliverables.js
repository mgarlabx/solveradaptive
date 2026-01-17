const Deliverables = {
    list: [],
    load() {
        if (!Program.id_program) {
            this.list = [];
            return;
        }
        Data.load('deliverables', {
            "resource": "get_deliverables",
            "id_program": Program.id_program
        }).then(data => {
            if (data && data.deliverables) {
                this.list = data.deliverables;
            } else {
                this.list = [];
            }
            Data.loadedIncrement()
        }).catch(error => {
            console.error('Error loading:', error);
        });
    },
};
