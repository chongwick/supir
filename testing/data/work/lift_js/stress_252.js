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
var v1 = 0;
var v2 = 0;
while ((v2 < 10)) {
    var v90 = (v91) => {
        var v86 = null;
        var work = async function* work(v46) {
            var v47 = (await v46);
            var v48 = (yield v47);
            var p = v46;
yield p; await p; return p;
            switch (v48) {
                case v86:
                    break;
            }
        };
        var v93 = (v91 == 2);
        if (v93) {
            return 0;
        }
        v86 += v91;
    };
    v1 += v2;
    var v7 = v1;
    var v8 = (v2++);
}
console.log(v1, v7);
