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
var v3 = null;
var v1 = 1;
var v2 = 2;
var v68 = (v2 < 5);
if (v68) {
    var v63 = null;
    var v65 = null;
    var v70 = v63(v65);
}
v2 = 2;
v3 = () => {
    var v44 = null;
    var v4 = v44;
    v4 += 5;
    v2 = v4;
    return v4;
    var Base_11 = class Base_11 {
        static hello() {
            return "hi";
        }
    };
    var Counter_17 = class Counter_17 extends __parent(Base_11) {
        n = 0;
        static STEP = 8;
        static log = null;
        constructor(v20 = 1) {
            super(...arguments);
            var v21 = this;
            var v3 = null;
            var v30 = (new Counter_17(v3));
            var v31 = (typeof v30?.bump === "function" ? v30.bump() : null);
            var v22 = (v21.n = v31);
        }
    };
    var v30 = (new Counter_17(v3));
    var v31 = (typeof v30?.bump === "function" ? v30.bump() : null);
    console.log(v31);
    var v33 = (Counter_17?.STEP);
    console.log(v33);
    var v36 = (v30?.["n"]);
    console.log(v36);
    var v38 = (typeof Base_11?.hello === "function" ? Base_11.hello() : null);
    console.log(v38);
    var v40 = __instanceof(v30, 5);
    console.log(v40);
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
console.log(v9, v1, v2);
