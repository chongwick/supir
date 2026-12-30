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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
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
var v1 = 0;
var v2 = 0;
var v7 = v1;
console.log(v1, v7);
var v10 = [];
var v11 = 5;
var v12 = (v10 + v11);
console.log(v12);
var v14 = (v10 - v11);
console.log(v14);
while ((v2 < 10)) {
    v1 += v2;
    var v8 = (v2++);
}
var v16 = (v10 * v11);
console.log(v16);
var v18 = (v10 !== v11);
console.log(v18);
var v44 = (v10 && v11);
var v28 = (v44 != v11);
console.log(v28);
var v22 = (v10 ** v11);
console.log(v22);
var v24 = (String(v10) + String(v11));
console.log(v24);
var v32 = (v10 !== v11);
var v36 = (v10 <= v32);
var v62 = (v36 ?? v11);
console.log(v62);
console.log(v28);
var v30 = (v10 === v11);
console.log(v30);
console.log(v32);
var v56 = (v10 << v11);
var v34 = (v56 < v11);
console.log(v34);
console.log(v36);
var v38 = (v10 > v11);
console.log(v38);
var v40 = (v10 >= v11);
console.log(v40);
var v42 = __cmp(v10, v11);
console.log(v42);
console.log(v44);
var v46 = (v10 || v11);
console.log(v46);
console.log(v16);
var v50 = (v10 & v11);
console.log(v50);
var v52 = (v10 | v11);
console.log(v52);
var v54 = (v10 ^ v11);
console.log(v54);
console.log(v56);
var v58 = (v10 >> v11);
console.log(v58);
var v60 = (v10 >>> "yes");
console.log(v60);
console.log(v62);
var v64 = (!v10);
console.log(v64);
var v66 = (~v10);
console.log(v66);
var v68 = (-v10);
console.log(v68);
console.log(v32);
var v72 = (++v10);
__write(v72);
var v74 = (--v10);
console.log(v74);
var v76 = (v10++);
console.log(v76);
var v84 = Math.trunc(Number(v10));
console.log(v84);
var v85 = null;
console.log(v85);
var v26 = (v10 ? "yes" : "A".repeat(65536));
console.log(v26);
var v86 = Number(v10);
console.log(v86);
var v88 = String(v10);
console.log(v88);
var v90 = Boolean(v10);
console.log(v90);
var v92 = __array(v10);
console.log(v92);
var v94 = Object(v10);
console.log(v94);
