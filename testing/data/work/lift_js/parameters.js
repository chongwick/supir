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
function f_1(v3 = 1, ...v4) {
    var v9 = __take(v4, "function");
    var {class: v7 = 7, ...v8} = __take(v4, "object") ?? {};
    var v5 = v4.length ? v4.pop() : undefined;
    var v10 = [v3, v4, v5, v7, v8];
    return v10;
}
var v12 = () => {
};
var v20 = (typeof JSON === "undefined" ? undefined : JSON);
var v19 = f_1(1, 2, 3, 4, { class: 5, z: 6 }, v12);
var v21 = (typeof v20?.stringify === "function" ? v20.stringify(v19) : null);
console.log(v21);
var v26 = (typeof JSON === "undefined" ? undefined : JSON);
var v25 = f_1(1, 2);
var v27 = (typeof v26?.stringify === "function" ? v26.stringify(v25) : null);
console.log(v27);
