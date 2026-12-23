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
var v2 = null;
function late(v7, ...v8) {
    function inner() {
        var v10 = (v7 + v2);
        return v10;
    }
    var v12 = inner();
    return v12;
    var Base = class Base {
    };
    var Sink = class Sink extends __parent(Base) {
        ["constructor"] = 1;
        get a() {
            var v41 = 1;
            var v42 = undefined;
            var v43 = undefined;
            var v44 = super.a(v41);
            var p = v41;
super.x = p; var q = new.target;
        }
        set a(v49 = 1) {
            var v50 = undefined;
            var v51 = undefined;
            var v52 = super.a(v49);
            var p = v49;
super.x = p; var q = new.target;
        }
        ["constructor"](v57 = 1, ...v58) {
            var {k: v59} = __take(v58, "object") ?? {};
            var v60 = super.constructor(v57);
            var p = v57;
super.x = p; var q = new.target;
        }
    };
    var work = async function* work(v64) {
        var v65 = (await v64);
        var v66 = (yield v65);
        var p = v64;
yield p; await p; return p;
    };
    var Base = function Base() {};
var work = 1; var Sink = class Sink {};
    var v73 = (new Sink());
}
var v4 = late(1);
console.log(v4);
v2 = 10;
var v16 = [1, 2];
var v17 = v16.map(late);
console.log(v17);
var v57 = null;
var v20 = late(v57);
console.log(v20);
