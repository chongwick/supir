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
var v40 = null;
var v7 = null;
var Base_35 = class Base_35 {
    static hello() {
        return "hi";
    }
};
var v1 = "b";
switch (v1) {
    case (v7 = "b"):
        console.log(v7);
        try {
            var v16 = 0;
            var v23 = (v16 % 3);
            switch (v23) {
                default:
                    var v22 = 3;
                    console.log("none");
                    var v14 = null;
                    var v29 = __push((v22 ??= []), v14);
            }
        }
        catch (__e21) {
            var v67 = __e21;
        }
        break;
    case "a":
        console.log(Number.EPSILON);
    default:
        console.log("none");
        v14 = null;
}
var v15 = [];
v16 = 0;
while ((v16 < (v40 = 8))) {
    var v20 = (++v16);
    break;
    var v33 = (v16++);
}
console.log(v15);
var Counter_41 = class Counter_41 extends __parent(Base_35) {
    n = 0;
    static STEP = 8;
    static log = null;
    constructor(v44 = 1) {
        super(...arguments);
        var v45 = this;
        var v46 = (v45.n = v44);
    }
};
var v54 = (new Counter_41("n"));
var v55 = (typeof v54?.bump === "function" ? v54.bump() : null);
console.log(v55);
var v57 = (Counter_41?.STEP);
console.log(v57);
console.log(Counter_41);
var v62 = (typeof Base_35?.hello === "function" ? Base_35.hello() : null);
console.log(v62);
var v64 = __instanceof(v54, Base_35);
console.log(v64);
