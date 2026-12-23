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
var v3 = null;
var v2 = (-0);
for (var v34, v23; (v2 < (v3 = 6)); v34 = 7, v23 = (typeof v3), v2 = (v23 ** v34)) {
    async function run_32() {
        function hot(v9, v10) {
            var v11 = (v9 + v10);
            return v11;
        }
        var v34 = (await 7);
        return v34;
    }
    console.log(run_32);
}
