const ExperienceGlossary = {
    render() {
        const rows = Module.glossary.map(item => ({
            title: item.caption_glossary,
            description: item.summary
        }));
        return CurriculumHome.list(rows);
    }
}
