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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
}
var v7 = null;
var v16 = null;
var v15 = null;
var v18 = null;
var v1 = 0;
__write(v1);
__L14: while ((v16 = ((v18 = (-0)) < (v15 = 6)))) {
    var v3 = 0;
    for (var v32, v6; (v7 = 2); v32 = (v13++), v6 = (v32++)) {
        if (v15) {
            continue;
            var v13 = 0;
            console.log(v13, 4);
            var v33 = null;
            if (v16) {
                break __L14;
                var v23 = (!4 !== !2);
                if (v23) {
                    continue __L14;
                }
            }
        }
        var v31 = (v18++);
        v1 %= v31;
    }
    var v17 = (v13++);
    while (v16) {
        v31 = (v18++);
    }
    v32 = (v13++);
}
