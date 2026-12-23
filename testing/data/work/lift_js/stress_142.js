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
var Base_55 = class Base_55 {
    static hello() {
        return "hi";
    }
};
var Counter_61 = class Counter_61 extends __parent(Base_55) {
    n = 0;
    static STEP = 8;
    static log = null;
    bump() {
        var v68 = this;
        var v70 = (v68.n += 2);
        var v2 = 0;
        var v6 = (++v2);
        console.log(v6);
        var v45 = null;
        return v45;
    }
};
var v1 = [];
var v2 = 0;
while ((v2 < 9)) {
    var v6 = (++v2);
    var v51 = "f";
    var v19 = (v51++);
}
console.log(v1);
var v21 = 0;
var v25 = (v26) => {
    var v28 = (v26 == 2);
    if (v28) {
        return 0;
    }
    v21 += v26;
};
var v33 = (typeof null?.each === "function" ? null.each(v25) : null);
async function Object_34() {
    var v36 = null;
    var v2 = 0;
    var v9 = (v2 % 3);
    switch (v9) {
        case 2147483647:
        default:
            var v1 = [];
            var v15 = __push((v1 ??= []), v2);
    }
    return null;
}
var v40 = (v41) => {
    return;
    var v74 = (new Counter_61(3));
    var v80 = (v74?.["n"]);
    var v42 = (v80 * v21);
    return v42;
};
console.log(v6);
var v45 = null;
console.log("ok?");
var v48 = /^a.*z$/ms;
console.log(v48);
console.log(null);
var v54 = null;
