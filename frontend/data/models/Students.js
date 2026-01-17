const Students = {
    list: [],
    load() {
        if (!Program.id_program) {
            this.list = [];
            return;
        }
        Data.load('students', {
            "resource": "get_students",
            "id_program": Program.id_program,
        }).then(data => {
            if (data && data.students) {
                this.list = data.students;
            } else {
                this.list = [];
            }
            Data.loadedIncrement();
            Data.trigger('Students.load');
        }).catch(error => {
            console.error('Error loading:', error);
        });
    },
};
