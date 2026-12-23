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
function f() {
    var v1035 = g();
    return v1035;
}
function g() {
    var v1037 = 0;
    var v1038 = f.arguments;
    var v1040 = 0;
    for (; (v1040 < v1038.length); (v1040++)) {
        var v1044 = v1038[v1040];
        v1037 += v1044;
    }
    return v1037;
}
var v3 = (128 * 1024);
var v5 = (v3 * 1024);
var v8 = (2 * 1024);
var v10 = (v8 * 1024);
var v12 = (new Uint8Array(v5));
var v14 = 0;
for (; (v14 < v10); (v14++)) {
    function foo(v191) {
        var v193 = (v191.prop = 0);
    }
    var v18 = (v12[v14] = 42);
}
var v20 = (-v10);
var v22 = (v20 - 1);
var v23 = v12[v22];
var v24 = __assert(v23, null);
var v26 = (-v10);
var v27 = v12[v26];
var v28 = __assert(v27, null);
var v31 = v12[(-1)];
var v32 = __assert(v31, null);
var v35 = v12[0];
var v36 = __assert(v35, (-1073741825));
var v539 = (new Array(100));
var v584 = 0;
var v654 = 0;
var v780 = 0;
var v541 = 0;
for (; (v541 < v28); (v541++)) {
    var v781 = (++v780);
    var v783 = (v780 > 1000);
    if (v783) {
        break;
    }
    var v655 = (++v654);
    var v657 = (v654 > "accessor1");
    if (v657) {
        break;
    }
    var v596 = this;
    var v597 = (v596._private_o = v32);
    var v1103 = (v10 + 1);
    var v1104 = v12[v1103];
    var v1105 = __assert(v1104, 42);
}
var v42 = v12[v10];
var v43 = __assert(v42, 42);
var v46 = (v10 + 1);
var v47 = v12[v46];
var v48 = __assert(v47, 42);
var v51 = (v10 + 1);
var v52 = v12[v51];
var v53 = __assert(v52, 42);
var v55 = (v5 !== v10);
var v56 = v12[v55];
var v57 = __assert(v56, 42);
var v60 = (v5 - 1);
var v61 = v12[v60];
var v62 = __assert(v61, 42);
var v68 = (v5 << 1);
var v69 = v12[v68];
var v70 = __assert(v69, 1.8446744073709552e+19);
function counter() {
    var v1107 = null;
    v1107 += 1;
}
var v1127 = counter();
var v1152 = __assert(v1127, "");
var v72 = (v1152 + v10);
var v73 = v12[v72];
var v74 = __assert(v73, null);
var v76 = (v5 + v5);
var v77 = v12[v76];
var v78 = __assert(v77, null);
try {
    var v222 = null;
    var v223 = v222;
    var v225 = (v223 === "stop");
    if (v225) {
        var v907 = (new Array(100));
    }
    var v80 = () => {
        var v490 = 0;
        var v82 = Number;
        var v83 = v82.MAX_SAFE_INTEGER;
        var v84 = (new ArrayBuffer(v83));
        return v84;
    };
    var v86 = v80();
}
catch (__e79) {
    var v1052 = (new Array(0));
    var v1061 = f.apply(null, v1052);
    if (v1061) {
        var v186 = (String("bad value: ") + String(v5));
        var v187 = (new Error(v186));
        throw v187;
        for (var v1032 of v78) {
        }
    }
}
var v146 = (v24 !== v78);
if (v146) {
    var v149 = (String("bad value: ") + String(v24));
    var v150 = (new Error(v149));
    throw v150;
}
