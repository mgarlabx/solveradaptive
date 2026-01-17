const CurriculumCompetency = {
    render() {
        const rows = Competencies.list.map(item => ({
            title: item.competency,
            description: item.description
        }));
        return CurriculumHome.list(rows);
    }
}
