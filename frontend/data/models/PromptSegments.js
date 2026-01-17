const PromptSegments = {
    list: [],

    // Load all prompt segments from the data source
    load() {
        Data.load('prompt_segments', {
            "resource": "get_prompt_segments",
        }).then(data => {
            if (data && data.prompt_segments) {
                this.list = data.prompt_segments;
            } else {
                this.list = [];
            }
        }).catch(error => {
            console.error('Error loading:', error);
        });
    },


};
