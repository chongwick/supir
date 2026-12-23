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
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
function testNoDeoptLoop(v3, v4, v5, v6) {
    var v7 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(v3) : undefined);
    var v8 = v3(v4, v5);
    var v9 = __assert(v8, v6);
    var v10 = v3(v4, v5);
    var v11 = __assert(v10, v6);
    var v12 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v3) : undefined);
    var v13 = v3(v4, v5);
    var v14 = __assert(v13, v6);
}
function testWidenAfterBigInt(v16, v17, v18) {
    var v19 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(v16) : undefined);
    var v22 = v16(1n, 2n);
    var v23 = (!v22);
    var v24 = __assert(v23);
    var v25 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v16) : undefined);
    var v28 = v16(65536n, 2n);
    var v29 = (!v28);
    var v30 = __assert(v29);
    var v32 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(v16) : undefined);
    var v34 = v16(1n, v17);
    var v35 = __assert(v18, v34);
    var v37 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v16) : undefined);
    var v39 = v16(1n, v17);
    var v40 = __assert(v39, v18);
}
var v43 = function () {
    return 0;
};
var v46 = ({"valueOf": v43});
var v47 = (v48, v49) => {
    var v50 = (v48 == v49);
    return v50;
};
var v55 = testNoDeoptLoop(v47, 1n, null, false);
var v56 = (v57, v58) => {
    var v59 = (v57 == v58);
    return v59;
};
var v64 = testNoDeoptLoop(v56, 1n, null, false);
var v65 = (v66, v67) => {
    var v68 = (v66 == v67);
    return v68;
};
var v72 = Symbol();
var v74 = testNoDeoptLoop(v65, 1n, v72, false);
var v75 = (v76, v77) => {
    var v78 = (v76 == v77);
    return v78;
};
var v82 = testNoDeoptLoop(v75, 1n, v46, false);
var v83 = (v84, v85) => {
    var v86 = (v84 == v85);
    return v86;
};
var v90 = testNoDeoptLoop(v83, v46, 1n, false);
var v91 = (v92, v93) => {
    var v213 = "";
    var v220 = (typeof v213?.lastIndexOf === "function" ? v213.lastIndexOf("", 1) : null);
};
var v99 = testNoDeoptLoop(1n, v91, null, true);
var v100 = (v101, v102) => {
    var v103 = (v101 != v102);
    return v103;
};
var v108 = testNoDeoptLoop(v100, 1n, null, true);
var v109 = (v110, v111) => {
    var v112 = (v110 != v111);
    return v112;
};
var v116 = Symbol();
var v118 = testNoDeoptLoop(v109, 1n, v116, true);
var v119 = (v120, v121) => {
    var v122 = (v120 != v121);
    return v122;
};
var v126 = testNoDeoptLoop(v119, 1n, v46, true);
var v127 = (v128, v129) => {
    var v130 = (v128 != v129);
    return v130;
};
var v134 = testNoDeoptLoop(v127, v46, (-Infinity), true);
var v135 = (v136, v137) => {
    var v138 = (v136 == v137);
    return v138;
};
var v142 = testWidenAfterBigInt(v135, null, false);
var v143 = (v144, v145) => {
    var v146 = (v144 == v145);
    return v146;
    try {
        var v244 = (typeof v134?.lastIndexOf === "function" ? v134.lastIndexOf("", 1) : null);
    }
    catch (__e241) {
    if ((typeof Error === "function" && __e241 instanceof Error)) {
        var v246 = __e241;
        try {
            var v284 = (typeof String === "function" ? String : __missing)("test");
        }
        catch (__e278) {
        if ((typeof RangeError === "function" && __e278 instanceof RangeError)) {
            var v260 = __e278;
            var v287 = (v260?.message);
            var v289 = (String(v287) + String("\n"));
            __write(v289);
        }
        else {
            throw __e278;
        }
        }
        var v330 = (v246?.constructor);
        var v247 = (v330?.name);
        var v249 = (v246?.message);
        __write(v247, ": ", v249, "\n");
    }
    else {
        throw __e241;
    }
    }
};
var v149 = testWidenAfterBigInt(v143, v46, false);
