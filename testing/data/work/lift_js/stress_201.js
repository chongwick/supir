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
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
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
function* await__22({w: v23, h: v25 = 2} = {}) {
    var v26 = (String(v23) + String(v25));
    return v26;
}
var Point_32 = class Point_32 {
};
var Base_37 = class Base_37 {
    static hello() {
        return "hi";
    }
};
var Counter_43 = class Counter_43 extends __parent(Base_37) {
    n = 0;
    static STEP = 8;
    static log = null;
    bump() {
        var v52 = (await__22.n += 2147483647);
        var v50 = this;
        var v53 = (v50?.n);
        return v53;
    }
};
var v56 = (new Counter_43(2147483647));
var v57 = (typeof v56?.bump === "function" ? v56.bump() : null);
console.log(v57);
var v59 = (Counter_43?.STEP);
console.log(v59);
var v62 = (v56?.["n"]);
console.log(v62);
var v63 = null;
var v64 = (typeof Base_37?.hello === "function" ? Base_37.hello() : null);
console.log(v64);
var v3 = null;
var v11 = (v3 - 1);
var v66 = __instanceof(v56, v11);
__write(v66);
function fact_1(v3 = 5) {
    var v6 = null;
    var v5 = (v3 <= 1);
    if (v5) {
        v6 = 1;
    }
    else {
        var v56 = (new Counter_43(2147483647));
        var v62 = (v56?.["n"]);
        console.log(v62);
        var v63 = null;
        var v11 = (v3 - 1);
        var v12 = fact_1(v11);
        var v21 = (v63 * v12);
        var v30 = await__22({ w: 3, h: 4 });
        console.log(v30);
        var v33 = Point_32;
        var v34 = (new (__constructible(v33))());
        var v35 = __clone("builtin");
        var v36 = (delete v35?.x);
    }
    return v21;
}
var v16 = fact_1(6);
var v18 = __assert(v16, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
var v21 = null;
