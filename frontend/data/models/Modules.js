const Modules = {
    list: [],

    load() {
        if (!Program.id_program) {
            this.list = [];
            return;
        }
        Data.load('modules', {
            "resource": "get_modules",
            "id_program": Program.id_program,
        }).then(data => {
            if (data && data.modules) {
                this.list = data.modules;
                this.loadPart('units');
                this.loadPart('authors');
                this.loadPart('theories');
                this.loadPart('glossary');
                this.loadPart('deliverables');
            } else {
                this.list = [];
            }
            Data.loadedIncrement()
        }).catch(error => {
            console.error('Erro ao carregar:', error);
        });
    },

    loadPart(parts) {
        let part = parts.slice(0, -1); // Remove 's' for singular
        if (parts == 'theories') part = 'theory'; // Exception for theories
        if (parts == 'glossary') part = 'glossary'; // Exception for glossary
        const idItem = `id_${part}`;
        Data.load(parts, {
            "resource": `get_module_${parts}`,
            "id_program": Program.id_program,
        }).then(data => {
            if (data && data.items) {
                this.list.forEach((module, index) => {
                    const filteredItems = data.items.filter(item => item.id_module === module.id_module);
                    this.list[index][parts] = filteredItems;
                });
            }
            Data.loadedIncrement()
        }).catch(error => {
            console.error('Erro ao carregar:', error);
        });
    },

};
