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
function __native(name) {
    return function (...values) {
        var names = values.map((_, index) => "a" + index).join(", ");
        try {
            return new Function(names, "return %" + name + "(" + names + ");")(...values);
        } catch (error) {
            return undefined;
        }
    };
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
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
function hot(v2, v3) {
    var v4 = (v2 + v3);
    return v4;
}
var v6 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
var v9 = hot(1, 2);
var v10 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
var v13 = hot(1, 1.5);
console.log(v13);
var v40 = 12;
var v104 = (--v40);
var v16 = (typeof v104);
console.log(v16);
var v18 = /a\/b+\//gi;
var v20 = v18.test("a/bb/");
console.log(v20);
var v22 = Math;
var v23 = v22.PI;
console.log(v23);
async function run() {
    var v27 = (await 7);
    return v27;
}
var v29 = run();
var P = class P { #x = 1; };
var v31 = "A".repeat(65536);
function f() {
    var v33 = () => {
        return v31;
    };
    v31 = 5;
    var v36 = v33();
    return v36;
}
var v38 = f();
console.log(v31);
var v41 = 5;
var v42 = (v40 + v41);
console.log(v42);
var v44 = (v40 - v41);
console.log(v44);
var v46 = (v40 * v41);
console.log(v46);
var v48 = (v40 / v41);
console.log(v48);
var v50 = (v40 % v41);
console.log(v50);
var v52 = (v40 ** v41);
console.log(v52);
var v54 = (String(v40) + String(v41));
console.log(v54);
var v56 = (v40 == v41);
console.log(v56);
var v58 = (v40 != v41);
console.log(v58);
var v60 = (v40 === v41);
console.log(v60);
var v62 = (v40 !== v41);
console.log(v62);
var v64 = (v40 < v41);
console.log(v64);
var v66 = (v40 <= v41);
console.log(v66);
var v68 = (v40 > v41);
console.log(v68);
var v70 = (v40 >= v41);
console.log(v70);
var v72 = __cmp(v40, v41);
console.log(v72);
var v74 = (v40 && v41);
console.log(v74);
var v76 = (v40 || v41);
console.log(v76);
var v78 = (!v40 !== !v41);
console.log(v78);
var v80 = (v40 & v41);
console.log(v80);
var v82 = (v40 | v41);
console.log(v82);
var v84 = (v40 ^ v41);
console.log(v84);
var v86 = (v40 << v41);
console.log(v86);
var v88 = (v40 >> v41);
console.log(v88);
var v90 = (v40 >>> v41);
console.log(v90);
var v92 = (v40 ?? v41);
console.log(v92);
var v94 = (!v40);
console.log(v94);
var v96 = (~v40);
console.log(v96);
var v98 = (-v40);
console.log(v98);
var v100 = (+v40);
console.log(v100);
var v102 = (++v40);
console.log(v102);
console.log(v104);
var v106 = (v40++);
console.log(v106);
var v108 = (v40--);
console.log(v108);
var v112 = (v40 ? "yes" : "no");
console.log(v112);
var v114 = Math.trunc(Number(v40));
console.log(v114);
var v116 = Number(v40);
console.log(v116);
var v118 = String(v40);
console.log(v118);
var v120 = Boolean(v40);
console.log(v120);
var v122 = __array(v40);
console.log(v122);
var v124 = Object(v40);
console.log(v124);
