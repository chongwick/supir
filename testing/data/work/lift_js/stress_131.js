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
        var v25 = super.a(v22);
        var p = v22;
super.x = p; var q = new.target;
    }
    ["constructor"](v30 = null, ...v31) {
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
    try {
        var v92 = (new Error("boom"));
        throw v92;
    }
    catch (__e90) {
    if ((typeof Error === "function" && __e90 instanceof Error)) {
        var v95 = __e90;
        var v80 = [1, 2, 3, 4];
        var v81 = (v82) => {
            var v84 = (v82 == 2);
            if (v84) {
                return 0;
            }
            var v77 = 0;
            v77 += v82;
        };
        var v89 = (typeof v80?.each === "function" ? v80.each(v81) : null);
        var v96 = (typeof v89?.getMessage === "function" ? v89.getMessage() : null);
        console.log(v96);
    }
    else if ((typeof TypeError === "function" && __e90 instanceof TypeError) || (typeof RangeError === "function" && __e90 instanceof RangeError)) {
        v95 = __e90;
        throw v95;
    }
    else {
        throw __e90;
    }
    }
    finally {
        console.log("done");
    }
    while (true) {
        var v6 = null;
        if (!v6) {
            break;
        }
        var v61 = 0;
        var v66 = (v61 == 2);
        if (v66) {
            continue;
        }
        else {
            var v56 = 0;
            var v71 = (v56 > 3);
            if (v71) {
                break;
            }
        }
        var v74 = (v61++);
    }
    switch (v39) {
        case 1:
            break;
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v46 = (new Sink());
