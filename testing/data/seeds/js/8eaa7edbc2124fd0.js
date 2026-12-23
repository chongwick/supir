(function() {
    try {
        eval('\'\\\n\n\'');
    } catch {}

    try {
        new Function("/* comment */\n(/*;");
    } catch {}
})();
