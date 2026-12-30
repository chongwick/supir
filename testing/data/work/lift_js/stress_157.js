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
var v23 = null;
var v1 = 0;
while ((v1 < 6)) {
    var v22 = 0;
    var v39 = (v22 == 4);
    if (v39) {
        continue;
    }
    var v5 = (v1++);
    var v6 = 0;
    __L7: while ((v6 < 4)) {
        var v44 = 12;
        var v45 = 5;
        var v46 = (v44 + v45);
        console.log(v46);
        var v48 = (v44 - v45);
        console.log(v48);
        var v49 = null;
        var v50 = (v44 * v45);
        console.log(v50);
        var v52 = (v44 / v45);
        console.log(v52);
        var v54 = (v44 % v45);
        console.log(v54);
        var v56 = (v44 ** v45);
        console.log(v56);
        var v58 = (String(v44) + String(v45));
        console.log(v58);
        var v28 = (++v22);
        console.log(v28);
        var v19 = (v6++);
        console.log(v19);
        var v64 = (v44 === v6);
        console.log(v64);
        var v66 = (v44 !== v45);
        console.log(v66);
        var v68 = (v44 < v45);
        console.log(v68);
        var v70 = (v44 >= v45);
        console.log(v70);
        var v72 = (v44 > v45);
        console.log(v72);
        var v74 = (v44 >= v45);
        console.log(v74);
        var v76 = __cmp(v44, v45);
        console.log(v76);
        var v78 = (v44 && v45);
        console.log(v78);
        var v80 = (v44 || v45);
        console.log(v80);
        var v82 = (!v44 !== !v45);
        console.log(v82);
        var v84 = (v44 & v45);
        console.log(v84);
        var v86 = (v44 | v45);
        console.log(v86);
        var v88 = (v44 ^ v45);
        console.log(v88);
        var v90 = (v44 << v45);
        console.log(v90);
        var v92 = (v44 >> v45);
        console.log(v92);
        var v94 = (v44 ^ v45);
        console.log(v94);
        var v96 = (v44 ?? v45);
        console.log(v96);
        var v98 = (!v44);
        console.log(v98);
        var v100 = (~v44);
        console.log(v100);
        var v102 = (-v44);
        console.log(v102);
        try {
            var v30 = (v22 < 3);
            if (v30) {
                var v33 = (new Error("again"));
                throw v33;
                while (((v23 = 0) < 3)) {
                    var v42 = (v23++);
                    var v11 = (v6 == 2);
                    if (v11) {
                        continue __L7;
                    }
                    continue;
                }
            }
        }
        catch (__e27) {
            var v131 = __e27;
        }
        var v104 = (+v44);
        console.log(v104);
        var v106 = (++v44);
        console.log(v106);
        var v108 = (--v44);
        console.log(v108);
        var v110 = (v44++);
        console.log(v110);
        var v112 = (v44--);
        console.log(v112);
        var v116 = (v44 ? "yes" : "no");
        console.log(v116);
        var v118 = Math.trunc(Number(v44));
        console.log(v118);
        console.log(v49);
        var v122 = Object(v44);
        console.log(v122);
        var v124 = Boolean(v44);
        console.log(v124);
        var v126 = __array(v44);
        console.log(v126);
        var v128 = Object(v44);
        console.log(v128);
        v23 = 0;
        console.log(v22);
    }
    var v20 = (v1++);
}
console.log(v1, v6);
var v16 = (v1 > 3);
if (v16) {
}
