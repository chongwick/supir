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
        var v30 = null;
        var v25 = super.a(v30);
        var p = v22;
super.x = p; var q = new.target;
    }
};
var Base_47 = class Base_47 {
};
async function* work_82(v83) {
    var v84 = (await v83);
    var v85 = (yield v84);
    var p = v83;
try {
    var {a, b: [c]} = {a: 1, b: [2]};
} finally {
    v83 = p;
}
    switch (v85) {
        case 1:
            break;
    }
}
var Sink_49 = class Sink_49 extends __parent(Base_47) {
    ["constructor"] = 1;
    get a() {
        var v60 = 1;
        var v61 = undefined;
        var v62 = undefined;
        var v63 = super.a(v60);
        var p = v60;
super.x = p; var q = new.target;
    }
    set a(v68 = 1) {
        var v69 = undefined;
        var v70 = undefined;
        var v71 = super.a(v68);
        var p = v68;
super.x = p; var q = new.target;
    }
    ["constructor"](v76 = 1, ...v77) {
        var {k: v78} = __take(v77, "object") ?? {};
        var v79 = super.constructor(v76);
        var p = v76;
super.x = p; var q = new.target;
    }
};
var v91 = undefined;
try {
    v91 = eval("var undefinedName = typeof nope;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v92 = (new Sink_49());
var work = async function* work(v37) {
    var v6 = null;
    var v39 = (yield v6);
    var p = v37;
yield p; await p; return p;
    switch (2) {
        case 1:
            break;
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v46 = (new Sink());
