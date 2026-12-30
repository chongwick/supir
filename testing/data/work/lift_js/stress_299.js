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
var v1 = 12;
var v2 = 5;
var v3 = (v1 + v2);
console.log(v3);
var v5 = (v1 - v2);
console.log(v5);
var v7 = (v1 << v2);
console.log(v7);
var v9 = (v1 / v2);
console.log(v9);
var v11 = (v1 % v2);
console.log(v11);
var v13 = (v1 ** v2);
console.log(v13);
console.log("k");
var v47 = (v1 << v2);
console.log(v47);
var v48 = null;
var v94 = (v48 < 3);
var v17 = (v1 == v94);
console.log(v17);
var v27 = (v1 <= v2);
console.log(v27);
var v28 = null;
var v19 = (v1 != v28);
console.log(v19);
var v21 = (v1 === v2);
console.log(v21);
var v29 = (v1 > v2);
var v23 = (v1 !== v29);
console.log(v23);
var v25 = (v1 < v2);
console.log(v25);
console.log(v29);
var v31 = (v1 >= v2);
console.log(v31);
var v33 = __cmp(v1, v2);
console.log(v33);
var v41 = (v1 ** v2);
console.log(v41);
var v42 = null;
var v35 = __cmp(v42, v2);
console.log(v35);
var v37 = (v1 || v2);
console.log(v37);
var v39 = (!v1 !== !v2);
console.log(v39);
var v83 = __array(v1);
console.log(v83);
console.log(v5);
var v63 = (++v1);
console.log(v63);
var v64 = null;
var v49 = (v1 >> v64);
console.log(v49);
var v85 = Object(v1);
console.log(v85);
var v53 = (v1 ?? v2);
console.log(v53);
var v55 = (!v7);
console.log(v55);
var v57 = (~v1);
console.log(v57);
var v59 = (-v1);
console.log(v59);
var v61 = (+v1);
console.log(v61);
var v65 = (--v1);
console.log(v65);
var v67 = (v1++);
console.log(v67);
var v69 = (v1--);
console.log(v69);
var v70 = null;
var v73 = (v1 ? "yes" : "no");
console.log(v73);
var v75 = Math.trunc(Number(v1));
console.log(v75);
var v77 = Number(v1);
console.log(v77);
while (true) {
    var v90 = [1, 2, 3];
    var v91 = (typeof v90?.shift === "function" ? v90.shift() : null);
    v94 = v91;
    if (!v94) {
        break;
    }
    if (v59) {
        v94 = (v48 < 3);
        var v101 = ({"k": 1});
        var v102 = v101;
        var v111 = (v70?.["k"]);
        var v105 = ((v102 ??= [])["k"] = v111);
        var v107 = (v101?.[v47]);
        var v108 = v107;
        console.log(v108);
        var v112 = (v111 != null);
        console.log(v112);
        var v134 = (v101 != null);
        var v135 = (v102 != null);
        var v136 = (v134 && v135);
        var v137 = (0 != null);
        var v115 = (v136 && v137);
        console.log(v115);
        var v117 = (!v101);
        console.log(v117);
        console.log("__FILE__");
        var v121 = ({});
        console.log(v121);
        var v125 = null;
        console.log(null);
        var v129 = null;
        console.log(null);
    }
    console.log(v91);
}
var v79 = String(v1);
console.log(v79);
var v81 = Boolean(v1);
console.log(v81);
console.log(v83);
console.log(v85);
v90 = [1, 2, 3];
v91 = null;
