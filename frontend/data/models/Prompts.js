const Prompts = {
    list: [],

    // Load all prompts from the data source
    load() {
        if (!Program.id_program) {
            this.list = [];
            return;
        }
        Data.load('prompts', {
            "resource": "get_prompts",
            "id_program": Program.id_program
        }).then(data => {
            if (data && data.prompts) {
                this.list = data.prompts;
            } else {
                this.list = [];
            }
        }).catch(error => {
            console.error('Error loading:', error);
        });
    },


};
