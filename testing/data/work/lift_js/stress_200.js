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
function fact_1(v3 = 5) {
    var v6 = null;
    return v6;
    var v34 = 12;
    var v35 = 5;
    var v121 = (v34 + v35);
    console.log(v121);
    var v38 = (v34 - v35);
    console.log(v38);
    var v12 = fact_1(1);
    console.log(v12);
    var v25 = null;
    var v139 = Number.EPSILON;
    var v22 = (v139 + v25);
    var v28 = (v22 < 5);
    if (v28) {
        var v23 = null;
        var v30 = v23(v25);
        var v33 = v23(2);
        var v5 = (v3 <= v33);
        if (v5) {
            v6 = 1;
        }
    }
    var v42 = (v34 / v35);
    console.log(v42);
    var v44 = (v34 % v35);
    console.log(v44);
    var v46 = (v34 ** v35);
    console.log(v46);
    var v48 = (String(v34) + String(v35));
    console.log(v48);
    var v50 = (v34 == v35);
    console.log(v50);
    var v52 = (v34 != v35);
    console.log(v52);
    var v54 = (v34 === v35);
    console.log(v54);
    var v56 = (v34 !== v35);
    console.log(v56);
    var v58 = (v34 < v35);
    console.log(v58);
    var v60 = (v34 <= v35);
    console.log(v60);
    var v62 = (5 > v35);
    console.log(v62);
    var v64 = (v34 >= v35);
    console.log(v64);
    var v66 = __cmp(v34, v35);
    console.log(v66);
    var v68 = (v34 && v35);
    console.log(v68);
    var v70 = (v34 || v35);
    console.log(v70);
    var v72 = (!v34 !== !v35);
    console.log(v72);
    var v74 = (v34 & v35);
    console.log(v74);
    var v76 = (v34 | v35);
    console.log(v76);
    var v78 = (v34 ^ v35);
    console.log(v78);
    var v80 = (v34 << v35);
    console.log(v80);
    var v82 = (v34 >> v35);
    console.log(v82);
    var v84 = (v34 >>> v35);
    console.log(v84);
    var v86 = (v34 ?? v35);
    console.log(v86);
    var v88 = (!v34);
    console.log(v88);
    var v90 = (~v34);
    console.log(v90);
    var v92 = (-v34);
    console.log(v92);
    var v141 = "";
    console.log(v141);
    var v96 = (++v34);
    console.log(v96);
    var v98 = (--v34);
    console.log(v98);
    var v100 = (v34++);
    console.log(v100);
    var v21 = null;
    var v102 = (v34--);
    console.log(v102);
    var v106 = (v34 ? "yes" : "no");
    console.log(v106);
    var v108 = Math.trunc(Number(v34));
    console.log(v108);
    v6 = null;
    v6 = (v3 * v12);
    v23 = (v25) => {
        v22 = (v139 + v25);
        return v22;
    };
    var v110 = Number(v34);
    console.log(v110);
    var v112 = String(v34);
    console.log(v112);
    var v114 = Boolean(v34);
    console.log(v114);
    var v116 = __array(v34);
    console.log(v116);
    var v118 = Object(v34);
    console.log(v118);
}
var v16 = fact_1(6);
var v18 = __assert(v16, 720);
var v20 = (typeof strlen === "function" ? strlen : __missing)("builtin");
console.log(v20);
var v21 = null;
var v121 = (-7);
console.log(0, v121, 9223372036854775807, 1.5, (-0), Infinity, NaN, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "\x00\xff", null, false, null);
console.log(1208925819614629174706176n);
var v136 = 2147483647;
var v137 = (-2147483648);
var v138 = Number.MAX_VALUE;
var v139 = Number.EPSILON;
var v140 = (-Infinity);
var v141 = "";
var v142 = "A".repeat(65536);
var v143 = [];
