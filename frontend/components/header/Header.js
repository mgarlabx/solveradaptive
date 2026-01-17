const Header = {
    container: document.getElementById('header-container'),

    load() {
        this.container.innerHTML = `
            <h1>Solver Adaptive</h1>
            <div id="header-components">
                <div id="header-load-increment">
                    <div id="header-load-bar"></div>
                    <span id="header-load-text">0/13</span>
                </div>
                <div id="header-program-selector" class="header-selector"></div>
                <div id="header-student-selector" class="header-selector"></div>
                <div class="storage-btn" title="Visualizar dados salvos" onclick="Storage.view()">${Icons.eye}</div>
                </div>
            </div>
        `;
    },

        // Updates the load increment display
    loadedIncrement() {
        const completed = Data.loadCount;
        const max = 13;
        const percentage = Math.min((completed / max) * 100, 100);
        document.getElementById('header-load-bar').style.width = `${percentage}%`;
        document.getElementById('header-load-text').innerText = `${completed}/${max}`;
    },

    //========= PROGRAM SELECTOR ==========================================================//

    // Renders the program selector button
    programSelector() {
        const currentProgram = Programs.list.find(p => p.id_program === Program.id_program) || Programs.list[0];
        document.getElementById('header-program-selector').innerHTML = `
            <button id="program-selector-btn" onclick="Header.openProgramModal()">
                <span>${currentProgram.name}</span>
                ${Icons.chevronDownSmall}
            </button>
        `;
        if (!Program.id_program) {
            this.programSelect(Programs.list[0].id_program);
        }
    },

    // Opens the program selection modal
    openProgramModal() {
        const modalHtml = `
            <div id="program-selector-modal" class="program-selector-modal" onclick="Header.closeProgramModal(event)">
                <div class="program-selector-modal-content" onclick="event.stopPropagation()">
                    <div class="program-selector-modal-header">
                        <h2>Selecione um curso</h2>
                        <button class="program-selector-close-btn" onclick="Header.closeProgramModal()">
                            ${Icons.close}
                        </button>
                    </div>
                    <div class="program-selector-cards">
                        ${Programs.list.map(program => `
                            <div class="program-selector-card ${program.id_program === Program.id_program ? 'active' : ''}" 
                                 onclick="Header.selectProgramFromModal('${program.id_program}')">
                                <div class="program-selector-card-top">
                                    <div class="program-selector-card-icon">
                                        ${Icons.book}
                                    </div>
                                    <div class="program-selector-info">
                                        <span class="program-selector-type">${program.program_type}</span>
                                        <span class="program-selector-id">(id_program: ${program.id_program})</span>
                                    </div>
                                </div>
                                <h3>${program.name}</h3>
                                <div class="program-selector-card-check">
                                    ${Icons.checkmark}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        setTimeout(() => {
            document.getElementById('program-selector-modal').classList.add('show');
        }, 10);
    },

    // Closes the program selection modal
    closeProgramModal(event) {
        const modal = document.getElementById('program-selector-modal');
        if (!modal) return;
        if (event && event.target !== modal) return;
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    },

    // Selects a program from the modal
    selectProgramFromModal(id_program) {
        this.programSelect(id_program);
        this.closeProgramModal();
        this.programSelector(); // Update button text
    },

    // Handles program selection
    programSelect(id_program) {
        Program.id_program = id_program;
        Program.select();
        Section.close();
        Home.show();        
    },


    //========= STUDENT SELECTOR ==========================================================//


    // Renders the student selector button
    studentSelector() {
        if (!Students.list || Students.list.length === 0) {
            document.getElementById('header-student-selector').innerHTML = '';
            return;
        }
        const currentStudent = Students.list.find(s => s.id_student === Student.id_student) || Students.list[0];
        document.getElementById('header-student-selector').innerHTML = `
            <button id="student-selector-btn" onclick="Header.openStudentModal()">
                <span>${currentStudent.name}</span>
                ${Icons.chevronDownSmall}
            </button>
        `;
        if (!Student.id_student) {
            this.studentSelect(Students.list[0].id_student);
        }
    },

    // Opens the student selection modal
    openStudentModal() {
        const renderLevelDots = (level) => {
            const dots = [];
            for (let i = 1; i <= 3; i++) {
                dots.push(`<span class="student-selector-level-dot ${i <= level ? 'active' : ''}"></span>`);
            }
            return dots.join('');
        };

        const modalHtml = `
            <div id="student-selector-modal" class="student-selector-modal" onclick="Header.closeStudentModal(event)">
                <div class="student-selector-modal-content" onclick="event.stopPropagation()">
                    <div class="student-selector-modal-header">
                        <h2>Selecione um(a) aluno(a)</h2>
                        <button class="student-selector-close-btn" onclick="Header.closeStudentModal()">
                            ${Icons.close}
                        </button>
                    </div>
                    <div class="student-selector-cards">
                        ${Students.list.map(student => `
                            <div class="student-selector-card ${student.id_student === Student.id_student ? 'active' : ''}" 
                                 onclick="Header.selectStudentFromModal('${student.id_student}')">
                                <div class="student-selector-card-header">
                                    <div class="student-selector-card-icon">
                                        ${Icons.user}
                                    </div>
                                    <div>
                                        <h3>${student.name}</h3>
                                        <span class="student-selector-id">(id_student: ${student.id_student})</span>
                                    </div>
                                    <div class="student-selector-card-check">
                                        ${Icons.checkmarkSmall}
                                    </div>
                                </div>
                                <div class="student-selector-city">
                                    ${Icons.mapPin}
                                    ${student.city}
                                </div>
                                <div class="student-selector-section">
                                    <h4>Níveis mentais</h4>
                                    <div class="student-selector-levels">
                                        <div class="student-selector-level">
                                            <span>Cognitivo</span>
                                            <div class="student-selector-level-dots">
                                                ${renderLevelDots(student.level_cognitive)}
                                            </div>
                                        </div>
                                        <div class="student-selector-level">
                                            <span>Matemático</span>
                                            <div class="student-selector-level-dots">
                                                ${renderLevelDots(student.level_mathematical)}
                                            </div>
                                        </div>
                                        <div class="student-selector-level">
                                            <span>Linguístico</span>
                                            <div class="student-selector-level-dots">
                                                ${renderLevelDots(student.level_language)}
                                            </div>
                                        </div>
                                        <div class="student-selector-level">
                                            <span>Instrumental</span>
                                            <div class="student-selector-level-dots">
                                                ${renderLevelDots(student.level_instrumental)}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div class="student-selector-section">
                                    <h4>Dores e desejos</h4>
                                    <div class="student-selector-surveys">
                                        <div class="student-selector-survey">${student.survey_answer_1}</div>
                                        <div class="student-selector-survey">${student.survey_answer_2}</div>
                                        <div class="student-selector-survey">${student.survey_answer_3}</div>
                                        <div class="student-selector-survey">${student.survey_answer_4}</div>
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        setTimeout(() => {
            document.getElementById('student-selector-modal').classList.add('show');
        }, 10);
    },

    // Closes the student selection modal
    closeStudentModal(event) {
        const modal = document.getElementById('student-selector-modal');
        if (!modal) return;
        if (event && event.target !== modal) return;
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
        }, 300);
    },

    // Selects a student from the modal
    selectStudentFromModal(id_student) {
        this.studentSelect(id_student);
        this.closeStudentModal();
        this.studentSelector(); // Update button text
    },

    // Handles student selection
    studentSelect(id_student) {
        Student.id_student = id_student;
        Student.select();
        if (Section.option == 1) Section.show(1);
    },


};