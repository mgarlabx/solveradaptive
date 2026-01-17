const Programs = {
    list: [],

    // Load all programs from the data source
    load() {
        Data.load('programs', {
            "resource": "get_programs",
        }).then(data => {
            if (data && data.programs) {
                this.list = data.programs;
                Data.trigger('Programs.load');
            } else {
                this.list = [];
            }
        }).catch(error => {
            console.error('Error loading:', error);
        });
    },


};
