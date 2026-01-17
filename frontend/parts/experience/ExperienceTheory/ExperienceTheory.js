const ExperienceTheory = {
    render() {
        const rows = Module.theories.map(item => ({
            title: item.theory,
            description: item.description
        }));
        return CurriculumHome.list(rows);
    }
}
