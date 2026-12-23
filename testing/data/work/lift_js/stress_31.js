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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
function* gen_1() {
    var v31 = null;
    var v28 = null;
    var v3 = (yield 1);
    var v5 = (yield ["key", v3]);
    var v7 = [(-Infinity)];
    var v8 = (yield* v7);
    try {
        var v15 = (new Error("boom"));
        throw v15;
    }
    catch (__e13) {
    if ((typeof Error === "function" && __e13 instanceof Error)) {
        var v18 = __e13;
        var v19 = (typeof v18?.getMessage === "function" ? v18.getMessage() : null);
        console.log(v19);
    }
    else if ((typeof TypeError === "function" && __e13 instanceof TypeError) || (typeof RangeError === "function" && __e13 instanceof RangeError)) {
        v18 = __e13;
        while ((v31 = ((v28 = 0) < 9))) {
            var v34 = 3;
            var v32 = (v34--);
            break;
            try {
                continue;
                switch (v15) {
                    default:
                        var v27 = [];
                        var v41 = __push((v27 ??= []), v8);
                }
            }
            catch (__e33) {
                var v48 = __e33;
            }
            var v45 = (v28++);
        }
        throw v18;
    }
    else {
        throw __e13;
    }
    }
    finally {
        console.log("done");
    }
}
var v9 = gen_1();
for (var v11 of __values(v9)) {
    console.log(v11);
    var v31 = null;
    var v27 = [];
    var v28 = 0;
    console.log(v27);
}
