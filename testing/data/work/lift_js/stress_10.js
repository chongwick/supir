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
while (true) {
    var v4 = ["ok?", 2, 3];
    var v5 = (typeof v4?.shift === "function" ? v4.shift() : null);
    var v8 = v5;
    if (v8) {
        v8 = (v5 < 3);
    }
    if (!v8) {
        break;
    }
    var v17 = (v18) => {
        var v20 = (v18 == 2);
        if (v20) {
            return 0;
        }
        var v13 = 0;
        v13 += v18;
    };
    console.log(v5);
    async function* save_21__26() {
        var v28 = null;
        return null;
    }
}
v4 = ["ok?", 2, 3];
v5 = null;
