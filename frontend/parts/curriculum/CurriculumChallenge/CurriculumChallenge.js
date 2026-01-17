const CurriculumChallenge = {
    render() {
        const Challenges = [];
        Modules.list.forEach(module => {
            let description = '';
            if (module.deliverables) {
                module.deliverables.forEach(deliverable => {
                    const deliverableItem = Deliverables.list.find(item => item.id_deliverable === deliverable.id_deliverable);
                    description += `<h4>Sprint ${deliverableItem.sprint}: ${deliverableItem.title} (${deliverableItem.adapter})</h4>`;
                    description += `<div class="curriculum-instructions"><ul>`;
                    description += `<li>Nível 1: ${deliverableItem.instructions_1}</li>`;
                    description += `<li>Nível 2: ${deliverableItem.instructions_2}</li>`;
                    description += `<li>Nível 3: ${deliverableItem.instructions_3}</li>`;
                    description += `</ul></div>`;
                });
            }
            Challenges.push({
                challenge: module.challenge,
                description: description
            });
        });
        const rows = Challenges.map(item => ({
            title: item.challenge,
            description: item.description
        }));
        return CurriculumHome.list(rows);
    }
}
