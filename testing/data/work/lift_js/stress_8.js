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
    constructor(v6 = (-0), ...v7) {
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
        var v37 = null;
        var p = v37;
super.x = p; var q = new.target;
        var v50 = [1, 2, 3];
        var v51 = null;
        while (true) {
            v51 = (typeof v50?.shift === "function" ? v50.shift() : null);
            var v54 = v51;
            if (v54) {
                v54 = (v51 < 3);
            }
            if (!v54) {
                break;
            }
            console.log(v51);
        }
    }
    async *__constructor(v22 = 1, ...v23) {
        var {k: v24} = __take(v23, "object") ?? {};
        var v30 = null;
        var v25 = super.a(v30);
        var v5 = (-0);
        var p = v5;
super.x = p; var q = new.target;
    }
};
console.log(0, (-7), 9223372036854775807, 1.5, (-0), Infinity, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "\x00\xff", true, false, null);
console.log(1208925819614629174706176n);
var v75 = 2147483647;
var v76 = (-2147483648);
var v77 = Number.MAX_VALUE;
var v78 = (-0);
var v79 = (-Infinity);
var v80 = "";
var v81 = "A".repeat(65536);
var v82 = [];
var work = async function* work(v37) {
    var v38 = (await v37);
    var v39 = (yield v38);
    var p = v37;
yield p; await p; return p;
    switch (v39) {
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v46 = (new Sink());
