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
function __write(...values) {
    if (typeof process === "object" && process.stdout && process.stdout.write) {
        for (var value of values) {
            try {
                process.stdout.write(String(value));
            } catch (error) {
                console.log(value);
            }
        }
    } else {
        console.log(...values);
    }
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
var v1 = "b";
switch (v1) {
    case "a":
        console.log("a");
    default:
        console.log("none");
        var Base_15 = class Base_15 {
        };
        var Counter_21 = class Counter_21 extends __parent(Base_15) {
            n = 0;
            static STEP = 8;
            static log = null;
            constructor(v24 = 1) {
                super(...arguments);
                var v25 = this;
                var v26 = (v25.n = v24);
            }
            bump() {
                var v28 = this;
                var v30 = (v28.n += 2);
                var v31 = (v28?.n);
                return v31;
            }
        };
        var v34 = (new Counter_21(3));
        var v35 = (typeof v34?.bump === "function" ? v34.bump() : null);
        console.log(v35);
        var v37 = (Counter_21?.STEP);
        console.log(v37);
        console.log("b");
        break;
        var v40 = (v34?.[Number.EPSILON]);
        console.log(v40);
        var v42 = (typeof Base_15?.hello === "function" ? Base_15.hello() : null);
        console.log(v42);
        var v44 = __instanceof(v34, Base_15);
        __write(v44);
}
