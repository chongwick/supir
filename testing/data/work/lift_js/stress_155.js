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
var Base = class Base {
};
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    constructor(v6 = Infinity, ...v7) {
        var {k: v8} = __take(v7, "object") ?? {};
        var v9 = super(v6);
        var p = v6;
super.x = p; var q = new.target;
        var v47 = 0;
        var v48 = 0;
        while (true) {
            var v22 = null;
            var v25 = super.a(v22);
            var v51 = (v48 < v25);
            if (!v51) {
                break;
            }
            v47 += v48;
            var v53 = v25;
            var v54 = (v48++);
        }
        console.log(v47, v53);
    }
    get a() {
        var v14 = 1;
        var v15 = undefined;
        var v16 = undefined;
        var v17 = super.a(v14);
        var p = v14;
super.x = p; var q = new.target;
    }
    set a(v22 = 1) {
        var v23 = undefined;
        var v24 = undefined;
        var v25 = super.a(v22);
        var v8 = null;
        var p = v8;
super.x = p; var q = new.target;
var v26 = undefined;
    }
};
var work = async function* work(v37) {
    var v38 = (await 10);
    var v39 = (yield v38);
    var p = v37;
yield p; await p; return p;
    switch (v39) {
        case 1:
            break;
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v46 = (new Sink());
