for (let i = 0; i < 100; i++) {
    function f() {
    }
    const a = Array(2);
    try {
        a.reduceRight(f);
    } catch(e) {
    }
}
