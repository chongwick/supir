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
function __missing() {
    return null;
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
var v16 = null;
var v15 = null;
var Base = class Base {
};
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = null;
    constructor(v30 = null, ...v31) {
        var {k: v32} = __take(v31, "object") ?? {};
        var v54 = null;
        var p = v54;
try {
    eval("this.#secret;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v50 = undefined;
        var v33 = super(v50);
        var p = v30;
super.x = p; var q = new.target;
    }
    get a() {
        var v38 = 1;
        var v39 = undefined;
        var v40 = undefined;
        var v41 = super.a(v38);
        var p = v38;
super.x = p; var q = new.target;
    }
    set a(v46 = 1) {
        var v47 = undefined;
        var v48 = undefined;
        var v61 = null;
        var v49 = super.a(v61);
        var p = v46;
super.x = p; var q = new.target;
var v50 = undefined;
    }
    ["constructor"](v54 = Infinity, ...v55) {
        var {k: v56} = __take(v55, "object") ?? {};
        var v57 = super.constructor(v54);
        var p = v54;
try {
    eval("this.#secret;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v50 = undefined;
    }
};
var v1 = "b";
var work = async function* work(v61) {
    var v22 = (await v61);
    var v63 = (yield v22);
    var p = v61;
yield p; await p; return p;
};
var v17 = () => {
    var v18 = v15;
    v18 += 5;
    v16 = v18;
    var v61 = null;
    var v22 = v61;
    var v63 = v22;
    return v63;
};
switch (v1) {
    case v17:
        var v70 = (new Sink());
        console.log(v70);
        var v61 = null;
        var v22 = v61;
        var v63 = v22;
        switch (v63) {
        }
    case "b":
        console.log("b");
        break;
        var Base = function Base() {};
var work = 1; var Sink = class Sink {};
        v70 = (new Sink());
    default:
        console.log("A".repeat(65536));
        v15 = 1;
        v16 = 2;
        var v23 = (typeof Infinity === "function" ? Infinity : __missing)();
        console.log(v23, v15, v16);
}
