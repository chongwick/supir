let iteration = 0;
function tick() {
    let f = new Function("s", "return /ab+c/.test(s);");
    noInline(f);
    let n = 100 + ((iteration * 37) % 400);
    for (let i = 0; i < n; i++) {
        if (!f("xxabbbcyy"))
            throw new Error("expected match at iteration " + iteration);
    }
    $vm.deleteAllCodeWhenIdle();
    if (++iteration < 400)
        setTimeout(tick, 0);
    else
        setTimeout(ftlTick, 0);
}

let hot = function(s) { return /ab+c/.test(s); };
noInline(hot);
let ftlIteration = 0;
function ftlTick() {
    let n = 100 + ((ftlIteration * 37) % 400);
    for (let i = 0; i < n; i++) {
        if (!hot("xxabbbcyy"))
            throw new Error("expected match at FTL iteration " + ftlIteration);
    }
    if (ftlIteration % 5 === 4)
        $vm.deleteAllCodeWhenIdle();
    if (++ftlIteration < 400)
        setTimeout(ftlTick, 0);
}
setTimeout(tick, 0);
