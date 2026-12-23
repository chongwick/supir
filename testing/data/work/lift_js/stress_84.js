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
console.log(0, (-7), 9223372036854775807, 1.5, (-0), Infinity, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "\x00\xff", true, false, null);
console.log(1208925819614629174706176n);
var v63 = Number.MAX_VALUE;
var v64 = (-2147483648);
var v65 = Number.MAX_VALUE;
var v66 = Number.EPSILON;
var v67 = (-Infinity);
var v68 = "";
var v69 = "A".repeat(65536);
var v70 = [];
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    constructor(v6 = 1, ...v7) {
        var {k: v8} = __take(v7, "object") ?? {};
        var v9 = super(v6);
        var p = v6;
super.x = p; var q = new.target;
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
        var v37 = null;
        var v25 = super.a(v37);
        var p = v22;
super.x = p; var q = new.target;
    }
    ["constructor"](v30 = 1, ...v31) {
        var {k: v32} = __take(v31, "object") ?? {};
        var v33 = super.constructor(v30);
        var p = v30;
super.x = p; var q = new.target;
    }
};
var work = async function* work(v37) {
    var v38 = (await v37);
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
var v45 = undefined;
var v46 = (new Sink());
