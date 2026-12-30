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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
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
var v22 = null;
function late(v27, ...v28) {
    var v32 = inner();
    return v32;
}
function inner() {
    var v27 = null;
    var v30 = (v27 + v22);
    return v30;
}
var v1 = [];
var v2 = 0;
while ((v2 < (v4 = 9))) {
    var v6 = (++v2);
    try {
        v22 = null;
        var v24 = late(1);
        console.log(v24);
        v22 = 10;
        var v42 = 12;
        var v43 = 5;
        var v50 = (v42 / v43);
        console.log(v50);
        var v51 = null;
        var v36 = ["A".repeat(65536), v51];
        var v37 = v36.map(late);
        console.log(v37);
        var v40 = late(v4);
        console.log(v40);
        var v9 = (v2 % 3);
        switch (v9) {
            case 0:
                continue;
            default:
                var v106 = (v42 >= v43);
                console.log(v106);
                var v73 = null;
                var v15 = __push((v1 ??= []), v73);
        }
        var v44 = (v42 + v43);
        console.log(v44);
        var v46 = (v42 - v43);
        console.log(v46);
        var v48 = (v42 * v43);
        console.log(v48);
        var v52 = (v42 % v43);
        console.log(v52);
        var v54 = (v42 ** v43);
        console.log(v54);
        var v56 = (String(v42) + String(v43));
        console.log(v56);
        var v58 = (v42 == v43);
        console.log(v58);
        var v60 = (v42 != v43);
        console.log(v60);
        var v62 = (v42 === v43);
        console.log(v62);
        var v64 = (v42 !== v43);
        console.log(v64);
        var v12 = (!v42);
        var v66 = (v42 < v12);
        console.log(v66);
        var v68 = (v42 <= v43);
        console.log(v68);
        var v70 = (v42 > v43);
        __write(v70);
        console.log(v106);
        v73 = null;
        var v74 = __cmp(v42, v43);
        console.log(v74);
        var v76 = (v42 && v43);
        console.log(v76);
        var v78 = (v42 || v43);
        console.log(v78);
        var v80 = (!v42 !== !v43);
        console.log(v80);
        var v82 = (v42 & v43);
        __write(v82);
        var v84 = (v42 | v43);
        console.log(v84);
        var v86 = (v42 ^ v43);
        console.log(v86);
        var v88 = (v42 << v43);
        console.log(v88);
        var v90 = (v42 >> v43);
        console.log(v90);
        var v92 = (v42 >>> v43);
        console.log(v92);
        var v94 = (v42 ?? v43);
        console.log(v94);
        console.log(v12);
        var v98 = (~v42);
        console.log(v98);
        console.log(v80);
        var v101 = null;
        console.log(v2);
        var v104 = (++v42);
        console.log(v104);
        console.log(v106);
        var v108 = (v42++);
        console.log(v108);
        var v110 = (v42--);
        console.log(v110);
        console.log(v101);
        var v116 = Math.trunc(Number(v42));
        console.log(v116);
        var v118 = Number(v42);
        console.log(v118);
        var v120 = String(v42);
        console.log(v120);
        var v122 = Boolean(v42);
        console.log(v122);
        var v124 = __array(v42);
        console.log(v124);
        var v126 = Object(v42);
        console.log(v126);
    }
    catch (__e7) {
        var v17 = __e7;
        break;
    }
    var v19 = (v2++);
}
console.log(v1);
