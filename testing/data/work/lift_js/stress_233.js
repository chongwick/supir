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
var v3 = null;
var v1 = 0;
function f() {
    v1 = 5;
    var v6 = v3();
    return v6;
}
var v8 = f();
console.log(v1);
var v10 = 12;
var v11 = [];
var v12 = (v10 + v11);
console.log(v12);
var v66 = (~v10);
console.log(v66);
var v67 = null;
var v14 = (v10 - v67);
console.log(v14);
var v15 = null;
var v16 = (v10 * v11);
console.log(v16);
var v18 = (v10 / v11);
console.log(v18);
var v20 = (v10 % v10);
console.log(v20);
console.log("no");
var v71 = null;
var v22 = (v71 ** v11);
console.log(v22);
var v24 = (String(v10) + String(v11));
console.log(v24);
var v25 = null;
var v26 = (v10 == v11);
console.log(v26);
var v38 = (v10 > v11);
var v28 = (v38 != v11);
console.log(v28);
var v30 = (v10 === v11);
console.log(v30);
var v32 = (v10 !== v11);
console.log(v32);
var v34 = (v10 < v11);
console.log(v34);
var v36 = (v10 / v11);
console.log(v36);
console.log(v38);
var v39 = null;
var v40 = (v10 >= v11);
console.log(v40);
console.log(v11);
var v44 = (v10 && v11);
console.log(v44);
console.log(v1);
var v48 = (String(v10) + String(v11));
console.log(v48);
var v50 = (v10 & v11);
console.log(v50);
var v51 = null;
var v76 = (v39++);
console.log(v76);
var v77 = null;
console.log(v77);
var v54 = (v10 ^ v11);
console.log(v54);
console.log(v51);
var v58 = (v10 >> v11);
console.log(v58);
var v60 = (v10 >>> v39);
console.log(v60);
var v62 = (v10 ?? v11);
console.log(v62);
var v64 = (!v10);
console.log(v64);
v3 = () => {
    return v1;
};
var v68 = (+v51);
console.log(v68);
console.log(v25);
var v74 = (--v10);
console.log(v74);
var v78 = (v10--);
console.log(v78);
var v82 = (v10 ? "yes" : "no");
console.log(v82);
var v84 = Math.trunc(Number(v10));
console.log(v84);
var v86 = Number(v15);
console.log(v86);
var v88 = String(v10);
__write(v88);
var v90 = Boolean(v67);
console.log(v90);
var v92 = __array(v10);
console.log(v92);
var v94 = Object(v10);
console.log(v94);
