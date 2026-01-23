document.addEventListener('DOMContentLoaded', () => {

    const appName = 'solveradaptive';
    Z.terms(appName, 'pt', res => {
        if (res === false) {
            Z.termsError('pt');
            return;
        } else {
            Z.recordAccess(appName);
        }
    });


    Storage.load();
    Header.load();
    Home.load();
    Footer.load();
    Programs.load();
    PromptSegments.load();

});
