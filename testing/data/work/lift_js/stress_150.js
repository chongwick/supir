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
var v2 = null;
var v12 = v2(2);
console.log(v12);
var v15 = 12;
var v97 = __array(v15);
var v7 = (v97 < 5);
if (v7) {
    v2 = (v4) => {
        v1 += v4;
        return v1;
        v15 = 12;
        var v16 = 5;
        var v17 = (v15 + v16);
        console.log(v17);
        var v47 = __cmp(v15, v16);
        var v19 = (v47 - v16);
        console.log(v19);
        var v21 = (v15 << v16);
        console.log(v21);
        var v23 = (v15 >= v16);
        console.log(v23);
        var v41 = (v15 <= v16);
        var v25 = (v41 % v16);
        console.log(v25);
        var v99 = __array(v15);
        var v27 = (v15 ** v99);
        console.log(v27);
        var v29 = (String(v15) + String(v16));
        console.log(v29);
        var v31 = (v15 == v16);
        console.log(v31);
        var v33 = (v15 != v16);
        __write(v33);
        var v35 = (v15 === v16);
        __write(v35);
        var v43 = (v15 > v16);
        console.log(v43);
        var v39 = (v15 < v16);
        console.log(v39);
        console.log(v41);
        console.log(v43);
        var v45 = (v15 >= v16);
        __write(v45);
        console.log(v2);
        var v49 = (v15 && v16);
        console.log(v49);
        var v51 = (v15 || v16);
        console.log(v51);
        var v52 = null;
        var v53 = (!v15 !== !v16);
        console.log(v53);
        var v55 = (v15 & v16);
        console.log(v55);
        var v57 = (v15 | v16);
        console.log(v57);
        var v59 = (v15 ^ v16);
        console.log(v59);
        var v61 = (v15 << v16);
        __write(v61);
        var v63 = (v15 >> v16);
        console.log(v63);
        var v64 = null;
        var v65 = (v15 >>> v16);
        console.log(v65);
        var v67 = (v15 ?? v16);
        console.log(v67);
        var v69 = (!v15);
        console.log(v69);
        var v71 = (~v15);
        console.log(v71);
        var v73 = (-v15);
        console.log(v73);
        var v75 = (+v15);
        console.log(v75);
        var v77 = (++v15);
        console.log(v77);
        console.log(v67);
        v64 = null;
        var v81 = (v15++);
        console.log(v81);
        var v83 = (v15--);
        console.log(v83);
        console.log(v64);
        v52 = null;
        var v89 = Math.trunc(Number(v15));
        console.log(v89);
        var v91 = Number(v15);
        console.log(v91);
        var v93 = Math.trunc(Number(v15));
        console.log(v93);
        var v95 = Boolean(v15);
        console.log(v95);
        console.log(v97);
        console.log(v99);
    };
    var v4 = null;
    var v9 = v2(v4);
}
console.log(v1);
