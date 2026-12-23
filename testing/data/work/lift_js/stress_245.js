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
var Base_1 = class Base_1 {
};
var Base = class Base {
};
var Counter_7 = class Counter_7 extends __parent(Base_1) {
    n = 0;
    static STEP = 8;
    static log = null;
    bump() {
        var v14 = this;
        var v16 = (v14.n += 2);
        var v17 = (v14?.n);
        return v17;
        var Sink = class Sink extends __parent(Base) {
            ["constructor"] = 1;
            constructor(v37 = 1, ...v38) {
                var {k: v39} = __take(v38, "object") ?? {};
                var v40 = super(v37);
                var p = v37;
super.x = p; var q = new.target;
            }
            get a() {
                var v45 = 1;
                var v46 = undefined;
                var v47 = undefined;
                var v48 = super.a(v45);
                var v6 = 8;
                var p = v6;
super.x = p; var q = new.target;
            }
            set a(v53 = 1) {
                var v54 = undefined;
                var v55 = undefined;
                var v56 = super.a(v53);
                var p = v53;
super.x = p; var q = new.target;
var v63 = undefined;
            }
            ["constructor"](v61 = 1, ...v62) {
                var {k: v63} = __take(v62, "object") ?? {};
                var v64 = super.constructor(v61);
                var p = v61;
super.x = p; var q = new.target;
            }
            static hello() {
                return "hi";
            }
        };
        var work = async function* work(v68) {
            var v69 = (await v68);
            var v70 = (yield v69);
            var p = v68;
yield p; await p; return p;
        };
        var Base = function Base() {};
var work = 1; var Sink = class Sink {};
        var v77 = (new Sink());
    }
};
var v68 = null;
var v69 = v68;
var v20 = (new Counter_7(v69));
var v21 = (typeof v20?.bump === "function" ? v20.bump() : null);
var v82 = [v21, 2, 3, 4];
var v83 = null;
var v84 = null;
var v85 = null;
var v38 = null;
var v86 = ([v38, v84, ...v85] = v82);
var v87 = ([v84, v83] = v82);
var v54 = null;
console.log(v83, v54, v85);
console.log("n");
var v23 = (Counter_7?.STEP);
console.log(v23);
var v26 = (v20?.["n"]);
console.log(v26);
var v28 = (typeof Base_1?.hello === "function" ? Base_1.hello() : null);
console.log(v28);
var v30 = __instanceof(v20, Base_1);
console.log(v30);
