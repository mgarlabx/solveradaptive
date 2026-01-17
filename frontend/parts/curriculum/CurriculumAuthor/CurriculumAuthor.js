const CurriculumAuthor = {
    render() {
        const rows = Authors.list.map(item => ({
            title: `${item.name} (${item.birth_year}-${item.death_year}) - ${item.country}`,
            description: item.biography
        }));
        return CurriculumHome.list(rows);
    }
}
