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
var v5 = [(-Infinity), 2, 3, 4];
var v33 = null;
var v7 = null;
var v8 = Number.MAX_VALUE;
var Base = class Base {
};
var v12 = Base;
var v36 = ([v33, v12, ...v8] = v5);
var v10 = ([v7, v33] = v5);
console.log(v33, v7, v8);
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v56 = undefined;
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    constructor(v17 = null, ...v18) {
        var {k: v19} = __take(v18, "object") ?? {};
        var v20 = super(v17);
        var p = v17;
super.x = p; var q = new.target;
    }
    set a(v33 = []) {
        var v34 = undefined;
        var v35 = undefined;
        v36 = super.a(v33);
        var p = v33;
super.x = p; var q = new.target;
    }
    ["constructor"](v41 = null, ...v42) {
        var {k: v43} = __take(v42, "object") ?? {};
        var v35 = null;
        var v44 = super.constructor(v35);
        var v48 = null;
        var v49 = v48;
        var v50 = v49;
        switch (v50) {
        }
        v56 = Sink;
        var p = v56;
super.x = p; var q = new.target;
    }
};
var v57 = (new Sink());
