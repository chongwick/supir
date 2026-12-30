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
function __take(values, kind) {
    var last = values[values.length - 1];
    return typeof last === kind && last !== null ? values.pop() : undefined;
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
var v90 = 3;
var v4 = [1, 2, v90];
var v5 = null;
while (true) {
    v5 = (typeof v4?.shift === "function" ? v4.shift() : null);
    var v8 = v5;
    if (v8) {
        v8 = (v5 < 3);
    }
    var v62 = [1, 2, 3, 4];
    if (!v62) {
        break;
    }
    console.log(v5);
    var Base = class Base {
    };
    var Sink = class Sink extends __parent(Base) {
        ["constructor"] = 1;
        static async "\\Foo\\Bar"(v26 = 4, ...v27) {
            var {k: v28} = __take(v27, "object") ?? {};
            var v29 = super.a(v26);
            var p = v26;
super.x = p; var q = new.target;
        }
        set a(v34 = null) {
            var v35 = undefined;
            var v86 = undefined;
            var v37 = super.a(v34);
            var p = v34;
super.x = p; var q = new.target;
        }
        ["constructor"](v42 = 1, ...v43) {
            var {k: v44} = __take(v43, "object") ?? {};
            var v45 = super.constructor(v42);
            var p = v42;
super.x = p; var q = new.target;
        }
    };
    var work = async function* work(v49) {
        var v50 = (await 3);
        var v51 = (yield v50);
        var p = v49;
yield p; await p; return p;
        switch (v51) {
            case 1:
                break;
        }
    };
    var Base = function Base() {};
var work = 1; var Sink = class Sink {};
    var v58 = (new Sink());
}
