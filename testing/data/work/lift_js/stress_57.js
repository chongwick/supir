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
function __missing() {
    return null;
}
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
var v50 = null;
function hot(v55, v56) {
    var v75 = Math;
    var v76 = v75.PI;
    var v4 = (v76 + 5);
    var v53 = (typeof null?.each === "function" ? null.each(v4) : null);
    var v57 = (v53 + v56);
    return v57;
}
var v1 = 1;
var v2 = 2;
var v3 = () => {
    var v4 = v1;
    var v75 = Math;
    var v76 = v75.PI;
    v4 = (v76 + 5);
    var v46 = null;
    var v48 = (v46 == 2);
    v2 = v48;
    return 3;
};
var v9 = (typeof v3 === "function" ? v3 : __missing)();
console.log(v9, v1, v2);
var v11 = 0;
var v20 = 0;
var v25 = 0;
console.log(v20, v25);
var v12 = (-0);
while ((v12 < 10)) {
    var v35 = (v20 + 3);
    if (v35) {
        break;
    }
    var v75 = Math;
    var v76 = v75.PI;
    var v4 = (v76 + 5);
    var v53 = (typeof null?.each === "function" ? null.each(v4) : null);
    v11 += v53;
    var v17 = v11;
    var v18 = (v12++);
}
var v45 = (v46) => {
    v3 = () => {
        v4 = v1;
        v75 = Math;
        v76 = v75.PI;
        v4 = (v76 + 5);
        var v48 = (v46 == 2);
        v2 = v48;
        return 3;
    };
    var v41 = 0;
    v41 += v46;
};
while ((v50 = 0)) {
    var v24 = (v20++);
    while ((v25 < 4)) {
        var v38 = (v25++);
    }
    var v39 = (v20++);
    var v59 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(hot) : undefined);
    var v62 = hot(1, 2);
    var v63 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(hot) : undefined);
    var v66 = hot(1, 1.5);
    console.log(v66);
    var v69 = (typeof 2147483647);
    console.log(v69);
    var v46 = null;
    var v48 = (v46 == 2);
    if (v48) {
        continue;
    }
    var v71 = /a\/b+\//gi;
    var v73 = v71.test("a/bb/");
    console.log(v73);
    v75 = Math;
    v76 = v75.PI;
    console.log(v76);
    async function run() {
        var v80 = (await 7);
        return v80;
    }
    var v82 = run();
    var P = class P { #x = 1; };
}
var v30 = (v25 == 2);
if (v30) {
}
console.log(v11, v17);
