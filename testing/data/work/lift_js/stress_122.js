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
console.log(0, (-7), 9223372036854775807, 1.5, (-0), Infinity, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "\x00\xff", true, false, null);
console.log(1208925819614629174706176n);
var v17 = 2147483647;
var v18 = (-2147483648);
var v19 = Number.MAX_VALUE;
var v20 = Number.EPSILON;
var v21 = (-Infinity);
var v22 = "";
var v23 = "A".repeat(65536);
var v24 = [];
var v25 = 12;
var v26 = 5;
var v27 = (v25 + v26);
console.log(v27);
var v29 = (v25 - v26);
console.log(v29);
var v30 = null;
var v31 = (v25 * v26);
console.log(v31);
var v33 = (v25 / v26);
console.log(v33);
var v35 = (v25 % v26);
console.log(v35);
var v37 = (v25 ** v26);
console.log(v37);
var v39 = (String(v25) + String(v26));
console.log(v39);
var v41 = (v25 == v26);
console.log(v41);
var v43 = (v25 != v26);
console.log(v43);
var v45 = (v25 === v26);
console.log(v45);
var v97 = (v25 ? "yes" : "no");
var v47 = (v25 !== v97);
console.log(v47);
var v49 = (v25 < v26);
console.log(v49);
var v51 = (v25 <= v26);
console.log(v51);
var v93 = (v25--);
console.log(v93);
var v55 = (v25 >= v26);
console.log(v55);
var v57 = __cmp(v19, v26);
console.log(v57);
var v59 = (v25 && v26);
console.log(v59);
var v61 = (v25 || v26);
console.log(v61);
var v63 = (!v25 !== !v26);
console.log(v63);
var v65 = (v25 & v26);
console.log(v65);
var v67 = (v25 | v26);
console.log(v67);
var v69 = (v25 ^ v26);
console.log(v69);
var v71 = (v25 << v26);
console.log(v71);
var v73 = (v25 >> v26);
console.log(v73);
var v75 = (v30 >>> v17);
console.log(v75);
var v77 = (v25 ?? v26);
console.log(v77);
var v79 = (!v25);
console.log(v79);
var v81 = (~v25);
console.log(v81);
var v83 = (-v25);
console.log(v83);
var v85 = (+v25);
console.log(v85);
var v87 = (++v25);
console.log(v87);
var v89 = (--v25);
console.log(v89);
var v91 = (v25++);
console.log(v91);
console.log(v93);
console.log(v97);
var v99 = Math.trunc(Number(v25));
console.log(v99);
var v101 = Number(v25);
console.log(v101);
var v103 = String(v25);
console.log(v103);
var v105 = Boolean(v25);
console.log(v105);
var v107 = __array(v25);
console.log(v107);
var v109 = Object(v25);
console.log(v109);
