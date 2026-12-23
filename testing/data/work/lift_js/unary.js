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
function __array(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (Array.isArray(value)) {
        return value;
    }
    if (typeof value !== "object") {
        return [value];
    }
    if (typeof value[Symbol.iterator] !== "function") {
        return Object.values(value);
    }
    var items = [];
    for (var item of value) {
        if (items.push(item) >= 65536) {
            break;
        }
    }
    return items;
}
var v1 = 12;
var v7 = JSON;
var v2 = (!v1);
var v3 = (~v1);
var v4 = (-v1);
var v5 = (+v1);
var v6 = [v2, v3, v4, v5];
var v8 = v7.stringify(v6);
console.log(v8);
var v15 = JSON;
var v10 = (++v1);
var v11 = (--v1);
var v12 = (v1++);
var v13 = (v1--);
var v14 = [v10, v11, v12, v13];
var v16 = v15.stringify(v14);
console.log(v16);
var v26 = JSON;
var v19 = Math.trunc(Number("3.9"));
var v20 = Number("3.9");
var v21 = String("3.9");
var v22 = Boolean("3.9");
var v23 = __array("3.9");
var v24 = Object("3.9");
var v25 = [v19, v20, v21, v22, v23, v24];
var v27 = v26.stringify(v25);
console.log(v27);
