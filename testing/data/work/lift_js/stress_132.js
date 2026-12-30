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
var v4 = null;
var v1 = 0;
var v3 = 0;
for (; (v3 < (v4 = 20)); (v3++)) {
    var v8 = (v3 % 2);
    if (v8) {
        continue;
    }
    v1 += v3;
}
console.log(v1);
var v13 = 12;
v4 = 5;
var v15 = (v13 + v4);
console.log(v15);
var v17 = (v13 - v4);
console.log(v17);
var v19 = (v13 * v4);
console.log(v19);
var v21 = (v13 / v4);
console.log(v21);
var v23 = (v13 % v4);
__write(v23);
var v25 = (v13 ** v4);
console.log(v25);
var v85 = (v13 ? "yes" : "no");
var v27 = (String(v13) + String(v85));
console.log(v27);
var v29 = (v13 == v4);
console.log(v29);
var v31 = (v13 != v4);
console.log(v31);
var v39 = (v13 <= v4);
var v33 = (v13 === v39);
console.log(v33);
var v35 = (v13 !== v4);
console.log(v35);
var v37 = (v13 < v4);
console.log(v37);
console.log(v39);
var v41 = (v13 > v4);
console.log(v41);
var v43 = (v13 >= v4);
console.log(v43);
var v45 = __cmp(v13, v4);
console.log(v45);
var v47 = (v13 && v4);
console.log(v47);
var v49 = (v13 || v4);
console.log(v49);
var v51 = (!v13 !== !v4);
console.log(v51);
var v53 = (v13 & v4);
console.log(v53);
var v55 = (v13 | v4);
console.log(v55);
var v57 = (v13 ^ v4);
console.log(v57);
var v59 = (v13 << v4);
console.log(v59);
var v61 = (v13 >> v4);
console.log(v61);
var v63 = (v13 >>> v4);
console.log(v63);
var v65 = (v13 ?? v4);
console.log(v65);
var v67 = (!v13);
console.log(v67);
var v69 = (~v13);
console.log(v69);
var v71 = (-v13);
console.log(v71);
var v73 = (+5);
console.log(v73);
var v75 = (++v13);
console.log(v75);
var v77 = (--v13);
console.log(v77);
var v79 = (v13++);
console.log(v79);
var v81 = (v13--);
console.log(v81);
console.log(v85);
var v87 = Math.trunc(Number(v13));
console.log(v87);
var v89 = Number(v13);
console.log(v89);
var v91 = String(v13);
console.log(v91);
var v93 = Boolean(v13);
console.log(v93);
var v95 = __array(v13);
console.log(v95);
var v97 = Object(v13);
console.log(v97);
