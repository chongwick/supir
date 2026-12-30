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
function __parent(value) {
    if (value === null) {
        return value;
    }
    try {
        Reflect.construct(Object, [], value);
        if (value.prototype === null || typeof value.prototype === "object") {
            return value;
        }
    } catch (error) {
        return class {};
    }
    return class {};
}
var Base_1 = class Base_1 {
};
__write("b");
var v50 = null;
var _9lives_7 = class _9lives_7 extends __parent(Base_1) {
    n = Number.MAX_VALUE;
    static STEP = "";
    static log = null;
    static async *await(v10 = 1) {
        var v36 = null;
        var v33 = null;
        while ((v36 = ((v33 = 0) < 10))) {
            var v32 = (Infinity + "");
            var v38 = v32;
            var v39 = (v33++);
        }
        __write("b");
        var v50 = null;
        var v12 = (v50.n = "none");
    }
};
var v32 = (Infinity + "");
var v38 = v32;
var v20 = (new _9lives_7(v38));
var v14 = this;
console.log(v14, "n");
var v40 = null;
console.log(v40);
console.log(v20);
var v36 = (0 < 10);
var v16 = (v36.n += 2);
console.log(v16);
var v28 = (typeof Base_1?.hello === "function" ? Base_1.hello() : null);
console.log(v28);
var v30 = __instanceof(v20, Base_1);
console.log(v30);
