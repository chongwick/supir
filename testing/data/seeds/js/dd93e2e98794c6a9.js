for (let i = 0; i < 3e5; i++) {
    ""[Symbol.iterator]().next();
    var o = {};
    o.k = i;
}
