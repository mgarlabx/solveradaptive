const Authors = {
    list: [],
    load() {
        if (!Program.id_program) {
            this.list = [];
            return;
        }
        Data.load('authors', {
            "resource": "get_authors",
            "id_program": Program.id_program,
        }).then(data => {
            if (data && data.authors) {
                this.list = data.authors;
                Program.authors_id = this.list.map(a => `- ${a.name} (ID: ${a.id_author})`).join('\n');
            } else {
                this.list = [];
            }
            Data.loadedIncrement()
        }).catch(error => {
            console.error('Error loading:', error);
        });
    },
};
