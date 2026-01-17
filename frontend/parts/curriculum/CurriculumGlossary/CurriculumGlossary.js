const CurriculumGlossary = {
    render() {
        const rows = Glossary.list.map(item => ({
            title: item.caption_glossary,
            description: item.summary
        }));
        return CurriculumHome.list(rows);
    }
}
