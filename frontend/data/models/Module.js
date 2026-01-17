const Module = {

    id_module: null,
    module: "",
    challenge: "",
    id_prompt: null,

    sort: null,
    authors: [],
    authors_tx: "",
    theories: [],
    theories_tx: "",
    glossary: [],
    deliverables: [],
    units: [],
    units_tx: "",
    summary: "",

    promptChallenge: "",
    promptFlashcards: "",
    promptQuizzes: "",
    promptPodcast: "",
    promptInfographic: "",
    promptChatbot: "",

    load() {
        const item = Modules.list.find(m => m.id_module === this.id_module);
        Object.assign(this, item);

        this.authors_tx = "";
        this.authors.forEach(row => {
            const author = Authors.list.find(a => a.id_author === row.id_author);
            if (author) {
                Object.assign(row, author);
                this.authors_tx += `- ${author.name} (${author.birth_year}-${author.death_year}) - ${author.country}\n${author.biography}\n\n`;
            }
        });
        this.theories_tx = "";
        this.theories.forEach(row => {
            const theory = Theories.list.find(t => t.id_theory === row.id_theory);
            if (theory) {
                Object.assign(row, theory);
                this.theories_tx += `- ${theory.theory}\n${theory.description}\n\n`;
            }
        });
        this.units_tx = "";
        this.units.forEach(row => {
            const unit = Units.list.find(u => u.id_unit === row.id_unit);
            if (unit) {
                Object.assign(row, unit);
                let description = unit.description;
                description = Tools.bullet(description, 'markdown');
                description = Links.removeLinks(description);
                this.units_tx += `Unidade: ${unit.unit}\n${description}\n`;
            }
        });
        this.glossary.forEach(row => {
            const glossary = Glossary.list.find(g => g.id_glossary === row.id_glossary);
            if (glossary) {
                Object.assign(row, glossary);
            }
        });
        this.deliverables.forEach(row => {
            const deliverable = Deliverables.list.find(d => d.id_deliverable === row.id_deliverable);
            if (deliverable) {
                Object.assign(row, deliverable);
            }
        });

        // Set deliverables for the current student
        Student.setDeliverables();

        // Load storage data for the selected student in this module
        Student.loadStorage();

        // Set prompts
        this.setPrompts();

    },


    setPrompts() {

        // Reset prompts
        this.promptChallenge = "";
        this.promptFlashcards = "";
        this.promptQuizzes = "";
        this.promptPodcast = "";
        this.promptInfographic = "";
        this.promptChatbot = "";

        // Challenge
        if (this.id_prompt) {
            this.promptChallenge = Prompt.getPromptById(this.id_prompt);
        }

        // Flashcards
        const n_words = 40; // número base de palavras por flashcard
        const n_characters = Math.floor(n_words * 7.5); // média de 7.5 caracteres por palavra
        const WORDS_0 = n_words;
        const WORDS_1 = n_words * 2;
        const CHARACTERS_0 = n_characters;
        const CHARACTERS_1 = n_characters * 2;

        let OBJECT_LEVEL_0 = "fácil";
        let OBJECT_LEVEL_1 = "fácil";
        let OBJECT_LEVEL_2 = "fácil";
        let OBJECT_LEVEL_3 = "médio";
        let OBJECT_LEVEL_4 = "difícil";
        if (Student.level_cognitive == 2) {
            OBJECT_LEVEL_0 = "fácil";
            OBJECT_LEVEL_1 = "fácil";
            OBJECT_LEVEL_2 = "médio";
            OBJECT_LEVEL_3 = "médio";
            OBJECT_LEVEL_4 = "difícil";
        } else if (Student.level_cognitive == 3) {
            OBJECT_LEVEL_0 = "fácil";
            OBJECT_LEVEL_1 = "médio";
            OBJECT_LEVEL_2 = "difícil";
            OBJECT_LEVEL_3 = "difícil";
            OBJECT_LEVEL_4 = "difícil";
        }

        this.promptFlashcards = Prompt.getPromptByPart('experience_flashcards');
        this.promptFlashcards = this.promptFlashcards.replaceAll('[[WORDS_0]]', WORDS_0);
        this.promptFlashcards = this.promptFlashcards.replaceAll('[[WORDS_1]]', WORDS_1);
        this.promptFlashcards = this.promptFlashcards.replaceAll('[[CHARACTERS_0]]', CHARACTERS_0);
        this.promptFlashcards = this.promptFlashcards.replaceAll('[[CHARACTERS_1]]', CHARACTERS_1);
        this.promptFlashcards = this.promptFlashcards.replaceAll('[[OBJECT_LEVEL_0]]', OBJECT_LEVEL_0);
        this.promptFlashcards = this.promptFlashcards.replaceAll('[[OBJECT_LEVEL_1]]', OBJECT_LEVEL_1);
        this.promptFlashcards = this.promptFlashcards.replaceAll('[[OBJECT_LEVEL_2]]', OBJECT_LEVEL_2);
        this.promptFlashcards = this.promptFlashcards.replaceAll('[[OBJECT_LEVEL_3]]', OBJECT_LEVEL_3);
        this.promptFlashcards = this.promptFlashcards.replaceAll('[[OBJECT_LEVEL_4]]', OBJECT_LEVEL_4);

        // Quizzes

        this.promptQuizzes = Prompt.getPromptByPart('experience_quizzes');
        this.promptQuizzes = this.promptQuizzes.replaceAll('[[OBJECT_LEVEL_0]]', OBJECT_LEVEL_0);
        this.promptQuizzes = this.promptQuizzes.replaceAll('[[OBJECT_LEVEL_1]]', OBJECT_LEVEL_1);
        this.promptQuizzes = this.promptQuizzes.replaceAll('[[OBJECT_LEVEL_2]]', OBJECT_LEVEL_2);
        this.promptQuizzes = this.promptQuizzes.replaceAll('[[OBJECT_LEVEL_3]]', OBJECT_LEVEL_3);
        this.promptQuizzes = this.promptQuizzes.replaceAll('[[OBJECT_LEVEL_4]]', OBJECT_LEVEL_4);


        // Podcast
        this.promptPodcast = Prompt.getPromptByPart('experience_podcast');
        // Infographic
        this.promptInfographic = Prompt.getPromptByPart('experience_infographic');

        // Chatbot
        this.promptChatbot = Prompt.getPromptByPart('experience_chatbot');


    },


};


