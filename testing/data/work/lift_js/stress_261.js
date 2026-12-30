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
var v2 = null;
while (((v2 = 0) < 10)) {
    var v10 = 12;
    var v11 = 5;
    var v54 = (v10 ^ v11);
    var v1 = (v54 + v2);
    var v7 = v1;
    var v8 = (v2++);
    var v12 = (v10 + v11);
    console.log(v12);
    var v14 = (v10 - v11);
    console.log(v14);
    var v16 = (v10 * v11);
    console.log(v16);
    var v92 = __array(v10);
    console.log(v92);
    var v93 = null;
    console.log(v93);
    var v20 = (v10 % v11);
    console.log(v20);
    var v34 = (v10 < v11);
    console.log(v34);
    var v35 = null;
    var v22 = (v35 ** v11);
    console.log(v22);
    var v24 = (String(v10) + String(v11));
    console.log(v24);
    var v44 = (v10 && v11);
    console.log(v44);
    var v45 = null;
    var v26 = (v10 == v45);
    console.log(v26);
    var v27 = null;
    var v28 = (v10 != v11);
    console.log(v28);
    var v36 = (v10 <= v11);
    var v62 = (v36 ?? v11);
    var v30 = (v62 === v11);
    console.log(v30);
    console.log(v27);
    console.log(v36);
    var v38 = (v10 > v11);
    console.log(v38);
    var v40 = (!v10 !== !v11);
    console.log(v40);
    var v42 = __cmp(v10, v11);
    console.log(v42);
    var v46 = (v10 || v11);
    console.log(v46);
    var v48 = (v10 || v11);
    console.log(v48);
    var v50 = (v10 & v11);
    console.log(v50);
    var v52 = (v10 | v11);
    console.log(v52);
    var v56 = (v10 << v8);
    console.log(v56);
    var v57 = null;
    console.log(v57);
    var v58 = (v10 >> v11);
    console.log(v58);
    var v72 = (++v10);
    console.log(v72);
    var v73 = null;
    var v60 = (v73 >>> v11);
    console.log(v60);
    console.log(v62);
    var v63 = null;
    var v64 = (!v10);
    console.log(v64);
    console.log(v63);
    var v68 = (-v10);
    console.log(v68);
    var v70 = (+v10);
    console.log(v70);
    var v74 = (--v72);
    console.log(v74);
    var v76 = (v10++);
    console.log(v76);
    var v78 = (v10--);
    console.log(v78);
    var v79 = null;
    var v82 = (v10 ? "yes" : v79);
    console.log(v82);
    var v84 = Math.trunc(Number(v10));
    console.log(v84);
    var v86 = Number(v10);
    console.log(v86);
    var v88 = String(v10);
    console.log(v88);
    var v90 = Boolean(v10);
    console.log(v90);
    var v94 = Object(v10);
    console.log(v94);
}
v1 = 0;
console.log(v1, v7);
