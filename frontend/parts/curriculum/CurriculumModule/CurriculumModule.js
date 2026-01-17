const CurriculumModule = {
    render() {
        const rows = Modules.list.map(item => ({
            title: item.module,
            description: item.summary + ' (' + item.hours + ' horas)'
        }));
        return CurriculumHome.list(rows);
    }
}
