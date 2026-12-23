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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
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
    ["constructor"] = null;
    constructor(v6 = 1, ...v7) {
        var {k: v8} = __take(v7, "object") ?? {};
        var v9 = super(v6);
        var p = v6;
super.x = p; var q = new.target;
        var v61 = [];
        var v62 = [];
        while ((v62 < 9)) {
            var v66 = (v62--);
            try {
                var v23 = null;
                var v69 = (v23 % 3);
                switch (v69) {
                    default:
                        var v75 = __push((v61 ??= []), v62);
                    case 0:
                        continue;
                }
                break;
            }
            catch (__e67) {
                var v77 = __e67;
                break;
            }
            var v79 = (v62++);
        }
        console.log(v61);
        var v80 = null;
    }
    get a() {
        var v14 = 5;
        var v15 = undefined;
        var v16 = undefined;
        var v17 = super.a(v14);
        var p = v14;
var v18 = (async function later() { await 1; });
    }
    set a(v22 = 1) {
        var v23 = undefined;
        var v24 = undefined;
        var v25 = super.a(v22);
        var p = v22;
super.x = p; var q = new.target;
    }
    ["constructor"](v30 = 1, ...v31) {
        var {k: v32} = __take(v31, "object") ?? {};
        var v50 = null;
        var v47 = 0;
        v47 += v50;
        var v53 = (v47 < 5);
        var v33 = super.constructor(v53);
        var p = v30;
super.x = p; var q = new.target;
var v34 = undefined;
    }
};
var work = async function* work(v37) {
    var v61 = [];
    console.log(v61);
    var v80 = null;
    var v39 = (yield v80);
    var p = v37;
yield p; await p; return p;
    switch (v39) {
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v46 = (new Sink());
