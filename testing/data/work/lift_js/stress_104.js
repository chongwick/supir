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
function __parent(value) {
    if (value === null) {
        return value;
    }
    try {
        Reflect.construct(Object, [], value);
        if (value.prototype === null || typeof value.prototype === "object") {
            return value;
        }
    } catch (error) {
        return class {};
    }
    return class {};
}
var v1 = 12;
var v2 = 5;
var v3 = (v1 + v2);
console.log(v3);
var v5 = (v1 - v2);
console.log(v5);
var v7 = (v1 * v2);
console.log(v7);
var v79 = String(v1);
var v9 = (v1 / v79);
console.log(v9);
var v11 = (v1 % v2);
console.log(v11);
var v13 = (v1 ** v2);
console.log(v13);
var v15 = (String(v1) + String(v2));
console.log(v15);
var v81 = Boolean(v1);
console.log(v81);
var v19 = (v1 != v2);
console.log(v19);
var v65 = (v1 === v2);
console.log(v65);
var v23 = (v1 !== v2);
console.log(v23);
var v25 = (v1 < v2);
console.log(v25);
var v27 = (v1 <= v2);
console.log(v27);
var v29 = (v1 > v2);
console.log(v29);
var v31 = (v1 >= v2);
console.log(v31);
var v33 = __cmp(v1, v2);
console.log(v33);
var v35 = (v1 && v2);
console.log(v35);
var v37 = (v1 || v2);
__write(v37);
var v39 = (!v1 !== !v2);
console.log(v39);
var v41 = (v1 & v2);
console.log(v41);
var v43 = (v1 | v2);
console.log(v43);
var Base_87 = class Base_87 {
};
var Counter_93 = class Counter_93 extends __parent(Base_87) {
    n = 0;
    static STEP = (-0);
    static log = null;
};
var v106 = (new Counter_93(v27));
console.log(v106);
var v46 = null;
var v47 = (v1 << v2);
console.log(v47);
var v49 = (v1 >> v2);
console.log(v49);
console.log(v46);
var v53 = (v1 ?? v2);
console.log(v53);
var v55 = (!v1);
console.log(v55);
var v57 = (~v1);
console.log(v57);
var v59 = (-v1);
console.log(v59);
var v61 = (+v1);
console.log(v61);
var v63 = (++v1);
console.log(v63);
console.log(v65);
var v67 = (v1++);
console.log(v67);
var v83 = __array(v1);
var v69 = (v83--);
console.log(v69);
console.log(v79);
var v80 = null;
var v73 = (v1 ? "yes" : v80);
console.log(v73);
var v75 = Math.trunc(Number(v1));
console.log(v75);
var v77 = Number(v1);
console.log(v77);
console.log(v81);
console.log(v83);
var v85 = Object(v1);
console.log(v85);
