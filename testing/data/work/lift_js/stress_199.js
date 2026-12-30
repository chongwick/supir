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
function* gen() {
    var v7 = () => {
        return "again";
        var v18 = gen();
        for (var v20 of __values(v18)) {
            console.log(v20);
        }
    };
    var v12 = (yield 1);
    var v14 = (yield ["key", v12]);
    var v17 = (yield* v7);
}
var v1 = 0;
function f() {
    var v23 = null;
    v1 = 5;
    var v7 = () => {
        return "again";
        var v18 = gen();
        for (var v20 of __values(v18)) {
            console.log(v20);
        }
    };
    var v10 = v7();
    return v10;
    while (((v23 = 0) < f)) {
        try {
            var v22 = "";
            var v28 = (++v22);
            var v12 = 1;
            if (v12) {
                continue;
            }
            if (v10) {
                var v33 = (new Error("again"));
                throw v33;
            }
        }
        catch (__e27) {
            var v45 = __e27;
        }
        var v42 = (v23++);
    }
}
var v8 = f();
__write(v1);
