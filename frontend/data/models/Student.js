const Student = {

    id_student: null,
    name: '',
    city: '',
    level_cognitive: 0,
    level_mathematical: 0,
    level_language: 0,
    level_instrumental: 0,
    survey_answer_1: '',
    survey_answer_2: '',
    survey_answer_3: '',
    survey_answer_4: '',
    deliverables: [],
    deliverables_tx: '',

    select() {
        const selectedStudent = Students.list.find(s => s.id_student == this.id_student);
        Object.assign(this, selectedStudent);
        Module.load();
    },

    setDeliverables() {

        this.deliverables = [];
        this.deliverables_tx = "";

        Module.deliverables.forEach(deliverable => {

            let instructions = deliverable.instructions_1;
            if (deliverable.adapter == 'level_cognitive' && Student.level_cognitive == 2) {
                instructions = deliverable.instructions_2;
            } else if (deliverable.adapter == 'level_cognitive' && Student.level_cognitive == 3) {
                instructions = deliverable.instructions_3;
            } else if (deliverable.adapter == 'level_mathematical' && Student.level_mathematical == 2) {
                instructions = deliverable.instructions_2;
            } else if (deliverable.adapter == 'level_mathematical' && Student.level_mathematical == 3) {
                instructions = deliverable.instructions_3;
            } else if (deliverable.adapter == 'level_language' && Student.level_language == 2) {
                instructions = deliverable.instructions_2;
            } else if (deliverable.adapter == 'level_language' && Student.level_language == 3) {
                instructions = deliverable.instructions_3;
            } else if (deliverable.adapter == 'level_instrumental' && Student.level_instrumental == 2) {
                instructions = deliverable.instructions_2;
            } else if (deliverable.adapter == 'level_instrumental' && Student.level_instrumental == 3) {
                instructions = deliverable.instructions_3;
            }

            const deliverableItem = {
                id_deliverable: deliverable.id_deliverable,
                adapter: deliverable.adapter,
                sprint: deliverable.sprint,
                title: deliverable.title,
                instructions: instructions,
            };

            this.deliverables_tx += `- Sprint ${deliverable.sprint}: ${deliverable.title}\n${instructions}\n\n`;

            this.deliverables.push(deliverableItem);

        });

    },

    // Load storage data for the selected student in this module
    loadStorage() {
        Student.storage = null;
        if (!Storage.item || !Array.isArray(Storage.item)) return;
        const storageStudent = Storage.item.find(s => (s.id_student == Student.id_student) && (s.id_program == Program.id_program));
        if (storageStudent) {
            const storageModule = storageStudent.modules.find(m => m.id_module == Module.id_module);
            if (storageModule) Student.storage = storageModule;
        }
    },


};


