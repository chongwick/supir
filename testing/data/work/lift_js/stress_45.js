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
var v6 = "only here";
console.log(v1, v6);
var v14 = 12;
var v15 = 5;
var v16 = (v14 + v15);
console.log(v16);
var v18 = (v14 - v15);
console.log(v18);
var v20 = (v14 * v15);
console.log(v20);
var v22 = (v14 / v15);
console.log(v22);
var v24 = (v14 % v15);
console.log(v24);
var v60 = (v14 << v15);
console.log(v60);
var v61 = null;
console.log(v61);
var v28 = (String(v14) + String(v15));
console.log(v28);
var v117 = (-2147483648);
var v30 = (v14 == v117);
console.log(v30);
var v32 = (v14 != v15);
console.log(v32);
var v82 = (v14--);
var v94 = Boolean(v82);
var v76 = (++v14);
var v34 = (v94 === v76);
console.log(v34);
var v36 = (v14 !== v15);
console.log(v36);
var v38 = (v14 < v15);
console.log(v38);
var v54 = null;
var v40 = (v14 <= v15);
console.log(v40);
var v3 = (v1 > 0);
if (v3) {
    v1 = 3;
    v1 = 2;
}
v1 = 4;
var v42 = (v14 > v15);
__write(v42);
var v44 = (v14 >= v15);
console.log(v44);
var v46 = __cmp(v14, v15);
console.log(v46);
var v48 = (v14 && v15);
console.log(v48);
var v62 = (v14 >> v15);
console.log(v62);
var v63 = null;
console.log(v63);
var v52 = (!v14 !== !v15);
console.log(v52);
console.log(v54);
var v56 = (v14 | v15);
console.log(v56);
var v58 = (v14 ^ v15);
console.log(v58);
var v72 = (-v14);
console.log(v72);
var v73 = null;
console.log(v73);
var v66 = (v14 ?? v15);
console.log(v66);
var v68 = (!v14);
console.log(v68);
var v70 = (~v14);
console.log(v70);
var v74 = (+v14);
console.log(v74);
console.log(v76);
var v78 = (--v14);
console.log(v78);
var v80 = (v14++);
console.log(v80);
console.log(v82);
console.log("text\n\"q\" $x #{y}");
var v88 = Math.trunc(Number(v14));
console.log(v88);
var v90 = Number(v14);
console.log(v90);
var v92 = String(v14);
console.log(v92);
console.log(v94);
var v96 = __array(v14);
console.log(v96);
var v98 = Object(v14);
console.log(v98);
console.log(0, null, 9223372036854775807, 1.5, (-0), Infinity, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "\x00\xff", true, false, null);
console.log(1208925819614629174706176n);
var v116 = 2147483647;
var v118 = Number.MAX_VALUE;
var v119 = Number.EPSILON;
var v120 = (-Infinity);
var v121 = "";
var v122 = "A".repeat(65536);
var v123 = [];
