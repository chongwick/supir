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
function __write_back(target, key, value) {
    if (target instanceof Map) {
        target.set(key, value);
    } else if (Array.isArray(target) || typeof target === "object" && target !== null
            && typeof target[Symbol.iterator] !== "function") {
        target[key] = value;
    }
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
function* __entries(value) {
    if (value === null || value === undefined) {
        return;
    }
    if (value instanceof Map) {
        yield* value.entries();
    } else if (typeof value[Symbol.iterator] === "function") {
        var index = 0;
        for (var item of value) {
            yield [index++, item];
        }
    } else {
        yield* Object.entries(value);
    }
}
var v1 = 12;
var v2 = 5;
var v3 = (v1 + v2);
console.log(v3);
var v5 = (v1 - v2);
console.log(v5);
var v7 = (v1 * v2);
console.log(v7);
var v9 = (v1 / v2);
console.log(v9);
var v11 = (v1 % v2);
console.log(v11);
var v31 = (v1 >= v2);
console.log(v31);
var v32 = null;
console.log(v32);
var v37 = (v1 || v2);
var v15 = (String(v1) + String(v37));
console.log(v15);
var v17 = (v1 == v2);
console.log(v17);
var v19 = (v1 != v2);
console.log(v19);
var v21 = (v3 >= v2);
console.log(v21);
var v22 = null;
var v23 = (v1 !== v2);
console.log(v23);
var v25 = (v1 < v2);
console.log(v25);
var v79 = String(v1);
__write(v79);
var v80 = null;
var v27 = (v1 <= v80);
console.log(v27);
var v29 = (v1 > v2);
console.log(v29);
var v57 = null;
var v33 = __cmp(v1, v2);
console.log(v33);
var v55 = (!v1);
console.log(v55);
console.log(v37);
var v63 = (++v1);
console.log(v63);
var v64 = null;
console.log(v64);
var v41 = (v1 & v57);
console.log(v41);
var v42 = null;
var v75 = Math.trunc(Number(v1));
console.log(v75);
var v45 = (v1 ^ v2);
console.log(v45);
var v47 = (v1 << v2);
console.log(v47);
var v49 = (v1 >> v2);
console.log(v49);
var v50 = null;
var v51 = (v1 & v2);
console.log(v51);
console.log(v57);
var v58 = null;
console.log(v58);
console.log(v22);
var v59 = (-v1);
console.log(v59);
var v90 = [1, 2];
var v94 = ({[Number.MAX_VALUE]: v90, "b": v42});
for (var __entry95 of __entries(v94)) {
    var v96 = __entry95[0];
    var v97 = __entry95[1];
    var v99 = (v47 + 1);
    console.log(v96, v99);
    var v101 = (v47 == 2);
    if (v101) {
        continue;
    }
}
var v35 = (v1 && v2);
console.log(v35);
v50 = null;
var v65 = (--v1);
console.log(v65);
var v67 = (v1++);
console.log(v67);
console.log(v27);
var v13 = (v1 ** v2);
var v73 = (v13 ? "yes" : "no");
console.log(v73);
console.log(v75);
var v77 = Number(v1);
console.log(v77);
var v81 = Boolean(v1);
console.log(v81);
var v83 = __array(v1);
console.log(v83);
for (var __entry98 of __entries(v97)) {
    v47 = __entry98[1];
    try {
    v99 = (v47 + 1);
    } finally {
        __write_back(v97, __entry98[0], v47);
    }
}
var v85 = Object(v1);
console.log(v85);
var v109 = ({"k": 1});
var v110 = v109;
var v113 = ((v110 ??= [])["k"] = 2);
var v115 = (v109?.["zz"]);
var v116 = v115;
console.log(v116);
var v119 = (v109?.["k"]);
var v120 = (v119 != null);
console.log(v120);
var v142 = (v109 != null);
var v143 = (v110 != null);
var v144 = (v142 && v143);
var v145 = (0 != null);
var v123 = (v144 && v145);
console.log(v123);
var v125 = (!v109);
console.log(v125);
console.log("__FILE__");
var v129 = ({});
console.log(v129);
var v133 = null;
console.log(null);
var v137 = null;
console.log(null);
