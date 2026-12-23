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
var v1 = 1;
var v2 = v1;
v1 += 4;
v1 = "now a string";
console.log(v1, v2);
var v7 = 12;
var v8 = 5;
var v9 = (v7 + v8);
console.log(v9);
var v11 = (v7 - v8);
console.log(v11);
var v13 = (v7 * v8);
console.log(v13);
var v15 = (v7 / v8);
console.log(v15);
var v17 = (v7 % v8);
console.log(v17);
var v19 = (v7 ** v8);
console.log(v19);
var v21 = (String(v7) + String(v8));
console.log(v21);
var v23 = (v7 == v8);
console.log(v23);
var v25 = (v7 != v8);
console.log(v25);
var v27 = (v7 === v8);
console.log(v27);
var v29 = (v7 !== v8);
console.log(v29);
var v31 = (v7 < v8);
console.log(v31);
var v33 = (v7 <= v8);
console.log(v33);
var v35 = (v7 > v8);
console.log(v35);
var v37 = (v7 >= v8);
console.log(v37);
var v39 = __cmp(v7, v8);
console.log(v39);
var v41 = (v39 && v8);
console.log(v41);
var v43 = (v7 || v8);
console.log(v43);
var v45 = (!v7 !== !v8);
console.log(v45);
var v46 = null;
var v47 = (v7 <= v8);
console.log(v47);
var v49 = (v7 | v8);
console.log(v49);
var v51 = (v7 | v8);
console.log(v51);
var v53 = (v7 << v8);
console.log(v53);
var v55 = (v7 >> v8);
console.log(v55);
var v57 = (v7 >>> v8);
console.log(v57);
var v59 = (v7 ?? v8);
console.log(v59);
var v61 = (!v7);
console.log(v61);
var v63 = (~v7);
console.log(v63);
var v65 = (-v46);
console.log(v65);
var v67 = (+v7);
console.log(v67);
var v69 = (++v7);
__write(v69);
var v71 = (--v7);
console.log(v71);
var v73 = (v7++);
console.log(v73);
var v75 = (v7--);
console.log(v75);
var v79 = (v7 ? "yes" : "no");
console.log(v79);
var v81 = Math.trunc(Number(v7));
console.log(v81);
var v83 = Number(v7);
console.log(v83);
var v85 = String(v7);
console.log(v85);
var v87 = Boolean(v7);
console.log(v87);
var v89 = __array(v7);
console.log(v89);
var v91 = Object(v7);
console.log(v91);
