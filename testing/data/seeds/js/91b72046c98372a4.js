function f(a6) {
    function f7() {
        try {
            return ("number").charCodeAt(0n);
        } catch(e11) {
        }
        function f12() {
            function f13(a14, a15) {
                eval();
                return f;
            }
            try { f13(); } catch (e) {}
            for (let i20 = 10; i20--, i20;) {
            }
            return a6;
        }
        return f12;
    }
    const t22 = f7();
    t22();
    return f;
}

__native_PrepareFunctionForOptimization(f);
f();
__native_OptimizeFunctionOnNextCall(f);
f(f);
