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
var v1 = 12;
var v2 = 5;
var v3 = (v1 + v2);
console.log(v3);
var v5 = (v1 - v2);
console.log(v5);
var v7 = (v1 * 1);
console.log(v7);
var v9 = (v1 / v2);
console.log(v9);
var v11 = (v1 % v2);
console.log(v11);
var v13 = (v1 ** v2);
console.log(v13);
var v15 = (v1 !== v2);
console.log(v15);
var v17 = (v1 == v2);
console.log(v17);
var v19 = (v1 != v2);
console.log(v19);
var v21 = (v1 === v2);
console.log(v21);
var v23 = (String(v1) + String(v2));
console.log(v23);
var v25 = (v1 < v2);
console.log(v25);
var v27 = (v1 <= v2);
console.log(v27);
var v31 = (v1 >= v2);
console.log(v31);
var v32 = null;
console.log(v32);
var v33 = __cmp(v1, v2);
console.log(v33);
var v35 = (v1 && v2);
console.log(v35);
var v37 = (v1 || v2);
console.log(v37);
var v39 = (!v1 !== !v2);
console.log(v39);
var v41 = (v1 & v2);
console.log(v41);
var v59 = (+v1);
console.log(v59);
var v60 = null;
var v43 = (v60 | v2);
console.log(v43);
var v45 = (v1 ^ v2);
console.log(v45);
console.log("no");
var v49 = (v1 >> v2);
console.log(v49);
var v51 = (v1 >>> v2);
console.log(v51);
var v53 = (v1 ?? v2);
console.log(v53);
var v55 = (!v1);
console.log(v55);
var v57 = (~v1);
console.log(v57);
var v73 = (v1 ? "yes" : "no");
var v61 = (+v73);
console.log(v61);
var v63 = (++v1);
console.log(v63);
var v65 = (--v1);
console.log(v65);
var v67 = (v1++);
console.log(v67);
var v69 = (v1--);
console.log(v69);
console.log(v73);
var v75 = Math.trunc(Number(v1));
console.log(v75);
var v77 = Number(v1);
console.log(v77);
var v79 = String(v1);
console.log(v79);
var v81 = Boolean(v1);
console.log(v81);
var v83 = __array(v1);
console.log(v83);
var v85 = Object(v1);
console.log(v85);
var v92 = null;
var v93 = (typeof v92?.getMessage === "function" ? v92.getMessage() : null);
console.log(v93);
throw v92;
console.log("done");
try {
    var v89 = (new Error("boom"));
    throw v89;
}
catch (__e87) {
    var v114 = __e87;
}
function* gen_101() {
    var v103 = (yield 1);
    var v105 = (yield ["key", v103]);
    var v107 = [2];
    var v108 = (yield* v107);
}
var v109 = gen_101();
for (var v111 of __values(v109)) {
    console.log(v111);
}
