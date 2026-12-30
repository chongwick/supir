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
var v87 = null;
var v1 = 12;
var v2 = 5;
var v63 = (v1 + v2);
console.log(v63);
var v5 = (v1 - v2);
console.log(v5);
var v6 = null;
var v7 = (v1 * v2);
console.log(v7);
var v9 = (v1 / v2);
console.log(v9);
var v57 = (~v1);
console.log(v57);
console.log("b");
var v106 = null;
var v13 = (v106 ** v2);
console.log(v13);
var v15 = (String(v1) + String(v2));
console.log(v15);
var v77 = Number(v1);
console.log(v77);
var v78 = null;
var v17 = (v78 == v2);
console.log(v17);
var v51 = (v1 != v2);
console.log(v51);
var v81 = Boolean(v1);
console.log(v81);
var v82 = null;
var v21 = (v82 === v2);
console.log(v21);
var v23 = (v1 !== v2);
console.log(v23);
var v25 = (v1 < v2);
console.log(v25);
var v27 = (v1 <= v2);
__write(v27);
var v28 = null;
var v29 = (v1 > v2);
console.log(v29);
var v30 = null;
var v31 = (v1 >= v2);
console.log(v31);
var v32 = null;
var v33 = __cmp(v1, v2);
console.log(v33);
var v35 = (v1 && v2);
console.log(v35);
var v84 = (v1 || v2);
console.log(v84);
var v44 = (!v1 !== !v2);
console.log(v44);
var v75 = Math.trunc(Number(v6));
console.log(v75);
var v76 = null;
console.log(v76);
var v43 = (v1 | v63);
console.log(v43);
v44 = null;
var v45 = (v1 ^ v2);
console.log(v45);
var v47 = (v1 << v2);
console.log(v47);
var v49 = (v1 >> v2);
console.log(v49);
console.log(v51);
var v53 = (v1 ?? v2);
console.log(v53);
var v100 = (!v1);
console.log(v100);
console.log(v57);
var v59 = (-v1);
console.log(v59);
var v61 = (+v1);
console.log(v61);
console.log("a");
var v65 = (--v1);
console.log(v65);
console.log(v32);
var v69 = (v1--);
console.log(v69);
var v88 = false;
console.log(v88);
var v79 = String(v28);
console.log(v79);
var v83 = __array(v1);
console.log(v83);
v84 = null;
var v85 = Object(v1);
console.log(v85);
var v97 = "b";
switch (v97) {
    case "a":
        console.log("a");
    case v30:
        break;
    default:
        console.log("none");
        var v89 = () => {
            var v90 = v87;
            v90 += 5;
            v88 = v90;
            return v90;
            v97 = "b";
        };
}
v87 = 1;
v88 = false;
var v95 = (typeof v89 === "function" ? v89 : __missing)();
console.log(v95, v87, v88);
