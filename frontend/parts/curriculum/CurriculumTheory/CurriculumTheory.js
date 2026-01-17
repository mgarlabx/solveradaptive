const CurriculumTheory = {
    render() {
        const rows = Theories.list.map(item => ({
            title: item.theory,
            description: item.description
        }));
        return CurriculumHome.list(rows);
    }
}
