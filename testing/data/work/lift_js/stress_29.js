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
    constructor(v6 = 1, ...v7) {
        var {k: v8} = __take(v7, "object") ?? {};
        var v9 = super(v6);
        var p = v6;
var gen = function gen() {};
var gen2 = gen;
    }
    set a(v22 = null) {
        var v23 = undefined;
        var v24 = undefined;
        var v25 = super.a(v22);
        var p = v22;
super.x = p; var q = new.target;
    }
    ["constructor"](v30 = Infinity, ...v31) {
        var {k: v32} = __take(v31, "object") ?? {};
        var v56 = null;
        var v33 = super.constructor(v30);
        var v6 = null;
        var p = v6;
var v34 = undefined;
try {
    v34 = eval("var re = /[/'\"]/g;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
        var v47 = 0;
        function* undefined_() {
            var v49 = () => {
                return v47;
                v56 = Number.EPSILON;
            };
            v47 = 5;
            var v52 = v49();
            return v52;
        }
        var v54 = undefined_();
        console.log(v47);
        v56 = 1;
        var v58 = (v56 > 0);
        if (v58) {
            v56 = 2;
            var v61 = "only here";
        }
        else {
            v56 = 4;
        }
        console.log(v56, v61);
    }
};
var work = async function* work(v37) {
    var v38 = (await v37);
    var v39 = (yield v38);
    var v31 = null;
    var p = v31;
yield p; await p; return p;
    switch (v39) {
        case 1:
            break;
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v46 = (new Sink());
