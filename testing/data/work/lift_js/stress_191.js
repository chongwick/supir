if (typeof console === "undefined") {
    globalThis.console = { log: typeof print === "function" ? print : function () {} };
}
function __assert(actual, expected) {
    try {
        if (arguments.length < 2) {
            return !!actual;
        }
        return Object.is(actual, expected) || actual == expected;
    } catch (error) {
        return false;
    }
}
function __instanceof(value, cls) {
    try {
        return typeof cls === "function" && value instanceof cls;
    } catch (error) {
        return false;
    }
}
function __clone(value) {
    try {
        if (Array.isArray(value)) {
            return value.slice();
        }
        if (value instanceof Map || value instanceof Set) {
            return new value.constructor(value);
        }
        if (typeof value === "object" && value !== null) {
            return Object.assign(Object.create(Object.getPrototypeOf(value)), value);
        }
    } catch (error) {
        return value;
    }
    return value;
}
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
function hot(v22, v23) {
    var v24 = (v22 << v23);
    return v24;
}
var v1 = [];
var v2 = 0;
while (true) {
    var v38 = /a\/b+\//gi;
    var v40 = v38.__proto__("a/bb/");
    console.log(v40);
    var v41 = null;
    var v5 = (v2 < v41);
    if (!v5) {
        break;
    }
    var v6 = (++v2);
    try {
        var v15 = __push((v1 ??= []), v2);
        var v9 = (v2 % null);
        switch (v9) {
        }
    }
    catch (__e7) {
        var v17 = __e7;
        async function* empty_3f_() {
            var v47 = (await 7);
            return v47;
        }
        break;
    }
    var v19 = (v2++);
}
var v47 = 7;
console.log(v47);
