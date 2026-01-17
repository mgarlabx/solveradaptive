const ExperienceAuthor = {
    render() {
        const rows = Module.authors.map(item => ({
                title: `${item.name} (${item.birth_year}-${item.death_year}) - ${item.country}`,
                description: item.biography
            }));
        return CurriculumHome.list(rows);
    }
}
