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
var v19 = null;
var v1 = 0;
var v3 = 0;
for (; (v3 < 20); (v19 = (v3++))) {
    var v34 = null;
    v1 = (v34 + v3);
}
console.log(v1);
var Base = class Base {
};
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    constructor(v18 = 1, ...v19) {
        var {k: v20} = __take(v19, "object") ?? {};
        var v21 = super(v18);
        var p = v18;
super.x = p; var q = new.target;
var v22 = undefined;
    }
    get a() {
        var v26 = 1;
        var v27 = undefined;
        var v28 = undefined;
        var v29 = super.a(v26);
        var p = v26;
super.x = p; var q = new.target;
        var v62 = [1, 2, 3];
        var v63 = null;
        while (true) {
            v63 = (typeof v62?.shift === "function" ? v62.shift() : null);
            var v66 = v63;
            if (v66) {
                v66 = (v63 < 3);
            }
            if (!v66) {
                break;
            }
            console.log(v63);
        }
    }
    set a(v34 = 1) {
        var v35 = undefined;
        var v36 = undefined;
        var v37 = super.a(v34);
        var p = v34;
super.x = p; var q = new.target;
    }
    ["constructor"](v42 = null, ...v43) {
        var {k: v44} = __take(v43, "object") ?? {};
        var v45 = super.constructor(v42);
        var p = v42;
super.x = p; var q = new.target;
    }
};
var v27 = null;
if (v27) {
}
var work = async function* work(v49) {
    var v50 = (await v49);
    var v51 = (yield v50);
    var p = v49;
yield p; await p; return p;
    var v18 = null;
    var p = v18;
try {
    eval("super.x = p; let q = new.target;");
}
catch (error) {
if (!(error instanceof SyntaxError)) {
    throw error;
}
}
var v22 = undefined;
    switch (v22) {
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v58 = (new Sink());
