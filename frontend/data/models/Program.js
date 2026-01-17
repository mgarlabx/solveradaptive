const Program = {

    id_program: null,
    type: null,
    label: '',
    name: '',
    authors_id: '',
    theories_id: '',
    glossary_id: '',
    summary: '',


    // Selects the current program and loads related data
    select() {
        const selectedProgram = Programs.list.find(p => p.id_program == this.id_program);
        Object.assign(this, selectedProgram || {
            id_program: null,
            type: null,
            label: null,
            name: null
        });
        this.load();
    },

    // Loads data related to the selected program
    load() {
        Data.loadCount = 0;
        Units.load();
        Theories.load();
        Authors.load();
        Competencies.load();
        Glossary.load();
        Deliverables.load();
        Modules.load();
        Students.load();
        Prompts.load();
    },



};


