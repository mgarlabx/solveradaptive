const Ai = {

    model: "gpt-5.2",

    async fetch(input, web_search = 0, schema_type = null, schema_item = null) {

        const body = {
            "resource": "ai_responses",
            "model": this.model,
            "input": input,
            "web_search": web_search,
            "schema_type": schema_type,
            "schema_item": schema_item
        };

        const raw = JSON.stringify(body);

        const requestOptions = {
            method: "POST",
            body: raw,
        };

        try {
            const response = await fetch(`${Settings.backendPath}index_ai.php`, requestOptions);
            const result = await response.json();
            return result.response;
        } catch (error) {
            console.log('error', error);
            return null;
        }
    },

}