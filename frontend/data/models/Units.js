const Units = {
    list: [],
    load() {
        if (!Program.id_program) {
            this.list = [];
            return;
        }
        Data.load('units', {
            "resource": "get_units",
            "id_program": Program.id_program,
        }).then(data => {
            if (data && data.units) {
                this.list = data.units;
            } else {
                this.list = [];
            }
            Data.loadedIncrement()
        }).catch(error => {
            console.error('Error loading:', error);
        });
    },
};
