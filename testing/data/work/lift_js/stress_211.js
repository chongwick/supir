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
var v1 = null;
while (((v1 = 0) < 6)) {
    var v5 = (v1++);
    var v6 = 0;
    var v20 = (++v1);
}
console.log(v1, v6);
while ((v6 < 4)) {
    var v11 = (v6 == 2);
    if (v11) {
        continue;
    }
    else {
        do {
            var v22 = 12;
            var v90 = (v22--);
            var v56 = (v22 && v90);
            console.log(v56);
            var v57 = null;
            var v108 = (v57 - 1);
        } while ((v108 > 0));
        var v16 = (v1 > 3);
        if (v16) {
            break;
        }
    }
    var v19 = (v6++);
    v22 = 12;
    var v23 = 5;
    var v24 = (v22 + v23);
    console.log(v24);
    var v68 = (v22 << v23);
    console.log(v68);
    var v28 = (v22 * v23);
    console.log(v28);
    var v30 = (v22 / v23);
    console.log(v30);
    var v32 = (v22 % v23);
    console.log(v32);
    var v34 = (v22 ** v23);
    console.log(v34);
    var v36 = (String(v22) + String(v23));
    console.log(v36);
    var v38 = (v22 == v23);
    console.log(v38);
    var v40 = (v22 != v23);
    console.log(v40);
    var v42 = (v22 - v23);
    console.log(v42);
    var v44 = (v22 !== v23);
    console.log(v44);
    var v46 = (v22 < v23);
    console.log(v46);
    var v48 = (v22 <= v23);
    console.log(v48);
    var v50 = (v22 > v23);
    console.log(v50);
    var v52 = (v22 >= v23);
    console.log(v52);
    var v54 = __cmp(v22, v23);
    console.log(v54);
    v90 = (v22--);
    v56 = (v22 && v90);
    console.log(v56);
    v57 = null;
    var v58 = (v22 || v23);
    console.log(v58);
    var v60 = (!v22 !== !v23);
    console.log(v60);
    var v62 = (v22 & v23);
    console.log(v62);
    var v88 = (v22++);
    console.log(v88);
    var v89 = null;
    var v64 = (v89 | v23);
    console.log(v64);
    var v65 = null;
    var v66 = (v22 ^ v23);
    console.log(v66);
    console.log(v68);
    var v70 = (v22 >> v23);
    console.log(v70);
    var v72 = (v22 >>> v23);
    console.log(v72);
    var v74 = (v22 ?? v23);
    console.log(v74);
    var v76 = (!v22);
    console.log(v76);
    var v78 = (~v22);
    console.log(v78);
    var v80 = (-v22);
    console.log(v80);
    var v82 = (+v22);
    console.log(v82);
    var v84 = (++v22);
    console.log(v84);
    var v86 = (--v22);
    console.log(v86);
    console.log(v65);
    var v94 = (v22 ? "yes" : "no");
    console.log(v94);
    var v96 = Math.trunc(Number(v22));
    console.log(v96);
    var v98 = Number(v22);
    console.log(v98);
    var v100 = String(v22);
    console.log(v100);
    var v102 = Boolean(v22);
    console.log(v102);
    var v104 = __array(v22);
    console.log(v104);
    var v106 = Object(v22);
    console.log(v106);
}
