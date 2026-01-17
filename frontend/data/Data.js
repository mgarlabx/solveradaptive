const Data = {

    loadCount: 0,

    async load(parts, body) {
        const requestOptions = {
            method: "POST",
            body: JSON.stringify(body),
        };
        try {
            const response = await fetch(Settings.backendPath + 'index_data.php', requestOptions);
            const result = await response.json();
            return result;
        } catch (error) {
            console.log('error', `${parts} - ${error.message}`);
            return null;
        }
    },

    loadedIncrement() {
        this.loadCount += 1;
        this.trigger('Data.loadedIncrement');
    },

    trigger(source) {
        if (source == 'Programs.load') {
            Header.programSelector();
        } else if (source == 'Students.load') {
            Header.studentSelector();
        } else if (source == 'Data.loadedIncrement') {
            Header.loadedIncrement();
        } else {
            console.log(`Data trigger from ${source}`);
        }
    },



};