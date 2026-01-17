const CurriculumUnits = {
    render() {
        const UnitsFormatted = [];
        Units.list.forEach(unit => {
            let description = unit.description;
            description = Tools.bullet(description);
            description = Tools.parse(description);
            description = `<div class="curriculum-instructions">${description}</div>`;
            UnitsFormatted.push({
                unit: unit.unit,
                description: description
            });
        });
        const rows = UnitsFormatted.map(item => ({
            title: item.unit,
            description: item.description
        }));
        return CurriculumHome.list(rows);
    }
}
