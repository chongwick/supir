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
var v1 = 12;
var v2 = 5;
console.log(v2);
var v55 = (!v1);
console.log(v55);
var v56 = null;
console.log(v56);
try {
    var v89 = (new Error("boom"));
    throw v89;
    var v104 = [1, 2, 3];
    var v105 = null;
    while (true) {
        var v85 = Object(v1);
        console.log(v85);
        var v86 = null;
        v105 = (typeof v86?.shift === "function" ? v86.shift() : null);
        var v108 = v105;
        if (!v108) {
            break;
        }
        var v59 = (-v1);
        console.log(v59);
    }
}
catch (__e87) {
if ((typeof Error === "function" && __e87 instanceof Error)) {
    var v92 = __e87;
    var v93 = (typeof v92?.getMessage === "function" ? v92.getMessage() : null);
    console.log(v93);
    var v94 = null;
}
else if ((typeof TypeError === "function" && __e87 instanceof TypeError) || (typeof RangeError === "function" && __e87 instanceof RangeError)) {
    v92 = __e87;
    throw v92;
}
else {
    throw __e87;
}
}
var v7 = (v1 * v2);
console.log(v7);
var v8 = null;
var v9 = (v1 / v2);
console.log(v9);
var v11 = (v1 % v2);
console.log(v11);
var v13 = (v8 ** v2);
console.log(v13);
var v15 = (String(v1) + String(v2));
console.log(v15);
var v17 = (v1 == v2);
console.log(v17);
var v19 = (v1 != v2);
console.log(v19);
var v33 = __cmp(v1, v2);
var v21 = (v1 === v33);
console.log(v21);
console.log(v94);
var v25 = (v1 < v2);
console.log(v25);
var v27 = (v1 <= v2);
__write(v27);
var v29 = (v1 > v2);
console.log(v29);
var v31 = (v1 >= v2);
console.log(v31);
console.log(v33);
var v35 = (v1 && v2);
console.log(v35);
console.log(v55);
var v39 = (!v1 !== !v2);
console.log(v39);
var v41 = (v1 & v2);
console.log(v41);
var v72 = null;
var v43 = (v1 | v72);
console.log(v43);
var v45 = (v1 ^ v2);
console.log(v45);
var v47 = (v1 << v2);
console.log(v47);
var v49 = (v1 >> v2);
console.log(v49);
var v51 = (v1 >>> v2);
console.log(v51);
var v53 = (v1 ?? v2);
console.log(v53);
var v57 = (~v1);
console.log(v57);
v59 = (-v1);
console.log(v59);
var v61 = (~v1);
console.log(v61);
var v63 = (++v11);
console.log(v63);
var v65 = (--v1);
console.log(v65);
var v67 = (v1++);
console.log(v67);
var v69 = (v1--);
console.log(v69);
var v73 = (v1 ? "yes" : v72);
console.log(v73);
var v75 = Math.trunc(Number(v1));
console.log(v75);
var v77 = Number(v1);
console.log(v77);
var v79 = String(v1);
console.log(v79);
if (v108) {
    console.log("done");
    v108 = (v105 < 3);
}
var v81 = Boolean(v1);
console.log(v81);
var v83 = __array(v1);
console.log(v83);
v85 = Object(v1);
console.log(v85);
v86 = null;
