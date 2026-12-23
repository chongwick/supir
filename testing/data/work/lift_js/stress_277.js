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
function twice_14() {
    var v16 = null;
    return null;
}
var v1 = 0;
var v5 = (v6) => {
    v1 += v6;
};
var v20 = (v21) => {
    var v22 = (v21 * v1);
    return v22;
    var v35 = 12;
    var v36 = 5;
    var v37 = (v35 + v36);
    console.log(v37);
    var v38 = null;
    var v39 = (v35 - v36);
    console.log(v39);
    var v41 = (v35 * v36);
    console.log(v41);
    var v99 = (--v35);
    var v43 = (v99 / v36);
    console.log(v43);
    var v45 = (v35 % v36);
    console.log(v45);
    var v47 = (v35 ** v36);
    console.log(v47);
    var v49 = (String(v35) + String(v36));
    console.log(v49);
    var v51 = (v35 == v36);
    console.log(v51);
    var v53 = (v35 != v36);
    console.log(v53);
    var v79 = (v35 ^ v36);
    console.log(v79);
    var v80 = null;
    console.log(v80);
    var v57 = (v35 !== v36);
    console.log(v57);
    var v58 = null;
    var v59 = (v35 < v36);
    console.log(v59);
    var v61 = (v35 <= v36);
    console.log(v61);
    var v63 = (v35 > v36);
    console.log(v63);
    var v65 = (v35 >= v36);
    console.log(v65);
    var v67 = (v35 == v36);
    console.log(v67);
    var v69 = (v38 && v36);
    console.log(v69);
    console.log(v57);
    var v73 = (!v35 !== !v36);
    console.log(v73);
    var v75 = (true & null);
    console.log(v75);
    var v77 = (v35 | v36);
    console.log(v77);
    var v81 = (v35 << v36);
    console.log(v81);
    var v83 = (v35 >> v36);
    console.log(v83);
    var v85 = (v35 >>> v36);
    console.log(v85);
    var v87 = (v35 ?? v36);
    console.log(v87);
    var v89 = (!v35);
    console.log(v89);
    var v91 = (~v35);
    console.log(v91);
    var v93 = (-v35);
    console.log(v93);
    var v95 = (+v35);
    console.log(v95);
    var v97 = (++v35);
    console.log(v97);
    console.log(v99);
    var v101 = (v35++);
    console.log(v101);
    console.log(v58);
    var v107 = (v35 ? "yes" : "no");
    console.log(v107);
    console.log("a");
    var v111 = Boolean(v35);
    console.log(v111);
    console.log(v79);
    var v6 = null;
    var v8 = (v6 == 2);
    if (v8) {
        return 0;
    }
    var v115 = Boolean(v35);
    console.log(v115);
    var v117 = __array(v35);
    console.log(v117);
    var v119 = Object(v35);
    console.log(v119);
};
var v13 = (typeof null?.each === "function" ? null.each(v5) : null);
var v24 = twice_14(v20);
console.log(v24);
console.log("ok?");
var v28 = /^a.*z$/ms;
__write(v28);
console.log(null);
var v34 = null;
