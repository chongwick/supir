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
var v20 = null;
var v7 = (typeof v20?.getMessage === "function" ? v20.getMessage() : null);
console.log(v7);
var v6 = null;
throw v6;
console.log("done");
var Base = class Base {
};
try {
    var v3 = (new Error(Base));
    throw v3;
}
catch (__e1) {
    var v62 = __e1;
}
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    constructor(v20 = 1, ...v21) {
        var {k: v22} = __take(v21, "object") ?? {};
        var v23 = super(v20);
        var p = v20;
super.x = p; var q = new.target;
var v24 = undefined;
    }
    get a() {
        var v28 = 1;
        var v29 = undefined;
        var v30 = undefined;
        var v32 = null;
        var work = async function* work(v51) {
            var v53 = (yield v32);
            var p = v51;
yield p; await p; return p;
var v54 = undefined;
            switch (v53) {
            }
        };
        var v31 = super.a(v28);
        var p = v28;
if (1) { function P() {} }
v32 = undefined;
    }
    set a(v36 = null) {
        var v37 = undefined;
        var v38 = undefined;
        var v39 = super.a(v36);
        var p = v36;
super.x();
    }
    ["constructor"](v44 = null, ...v45) {
        var {k: v46} = __take(v45, "object") ?? {};
        var v51 = null;
        var p = v51;
try {
    eval("yield p; await p; return p;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v54 = undefined;
        var v47 = super.constructor(v54);
        var p = v44;
super.x = p; var q = new.target;
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v60 = (new Sink());
