const Data = {

    loadCount: 0,
    tmp: 0,

    async load(parts, body) {
        const requestOptions = {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(body),
        };
        try {
            const response = await fetch(Settings.backendPath + 'index_data.php', requestOptions);
            if (!response.ok) {
                console.error(`[Data.load] HTTP Error ${response.status} for: ${parts}`);
                return null;
            }
            const result = await response.json();
            return result;
        } catch (error) {
            console.error('error', `${parts} - ${error.message}`);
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