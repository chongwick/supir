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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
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
var v37 = null;
var v39 = (v37 == 2);
if (v39) {
}
var Base_1 = class Base_1 {
    static hello() {
        return "hi";
    }
};
var Counter_7 = class Counter_7 extends __parent(Base_1) {
    n = 0;
    static STEP = 8;
    static log = null;
    constructor(v10 = 1) {
        super(...arguments);
        var v11 = this;
        var v12 = (v11.n = v10);
    }
    bump() {
        var v14 = this;
        var v20 = (new Counter_7(3));
        var v64 = __instanceof(v20, 8);
        var v16 = (v14.n += v64);
        var v17 = (v14?.n);
        return v17;
        function* gen_66() {
            var v68 = (yield 1);
            var v14 = this;
            var v17 = (v14?.n);
            var v70 = (yield ["key", v17]);
            var v72 = [2];
            var v73 = (yield* v72);
        }
    }
};
for (var v76 of __values("")) {
    console.log(v76);
}
var v51 = (v52) => {
    var v32 = 0;
    var v53 = (v52 * v32);
    return v53;
};
var v20 = (new Counter_7(3));
var v21 = (typeof v20?.bump === "function" ? v20.bump() : null);
console.log(v21);
var v52 = null;
var v32 = 0;
var v53 = (v52 * v32);
var v23 = (v53?.STEP);
console.log(v23);
var v26 = (v20?.["n"]);
console.log(v26);
var v28 = (typeof Base_1?.hello === "function" ? Base_1.hello() : null);
console.log(v28);
var v64 = __instanceof(v20, 8);
console.log(v64);
