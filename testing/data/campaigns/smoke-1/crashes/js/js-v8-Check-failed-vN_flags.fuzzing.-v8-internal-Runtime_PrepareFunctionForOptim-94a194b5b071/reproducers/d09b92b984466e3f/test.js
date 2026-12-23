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
var __native_OptimizeFunctionOnNextCall = __native("OptimizeFunctionOnNextCall");
var __native_PrepareFunctionForOptimization = __native("PrepareFunctionForOptimization");
function TestAsIntN() {
    var v5 = BigInt;
    var v8 = v5.asIntN(64, 0n);
    var v9 = __assert(v8, 0n);
    var v11 = BigInt;
    var v14 = v11.asIntN(8, 0n);
    var v15 = __assert(v14, 0n);
    var v17 = BigInt;
    var v20 = v17.asIntN(1, 0n);
    var v21 = __assert(v20, 0n);
    var v23 = BigInt;
    var v26 = v23.asIntN(0, 0n);
    var v27 = __assert(v26, 0n);
    var v29 = BigInt;
    var v32 = v29.asIntN(100, 0n);
    var v33 = __assert(v32, 0n);
    var v35 = BigInt;
    var v38 = v35.asIntN(64, 123n);
    var v39 = __assert(v38, 123n);
    var v41 = BigInt;
    var v44 = v41.asIntN(32, 123n);
    var v45 = __assert(v44, 123n);
    var v47 = BigInt;
    var v50 = v47.asIntN(8, 123n);
    var v51 = __assert(v50, 123n);
    var v53 = BigInt;
    var v56 = v53.asIntN(6, 123n);
    var v57 = __assert(v56, (-5n));
    var v59 = BigInt;
    var v62 = v59.asIntN(5, 123n);
    var v63 = __assert(v62, (-5n));
    var v65 = BigInt;
    var v68 = v65.asIntN(4, 123n);
    var v69 = __assert(v68, (-5n));
    var v71 = BigInt;
    var v74 = v71.asIntN(1, 123n);
    var v75 = __assert(v74, (-1n));
    var v77 = BigInt;
    var v80 = v77.asIntN(0, 123n);
    var v81 = __assert(v80, 0n);
    var v83 = BigInt;
    var v86 = v83.asIntN(72, 123n);
    var v87 = __assert(v86, 123n);
    var v89 = BigInt;
    var v92 = v89.asIntN(64, (-123n));
    var v93 = __assert(v92, (-123n));
    var v95 = BigInt;
    var v98 = v95.asIntN(32, (-123n));
    var v99 = __assert(v98, (-123n));
    var v101 = BigInt;
    var v104 = v101.asIntN(8, (-123n));
    var v105 = __assert(v104, (-123n));
    var v107 = BigInt;
    var v110 = v107.asIntN(6, (-123n));
    var v111 = __assert(v110, 5n);
    var v113 = BigInt;
    var v116 = v113.asIntN(5, (-123n));
    var v117 = __assert(v116, 5n);
    var v119 = BigInt;
    var v122 = v119.asIntN(4, (-123n));
    var v123 = __assert(v122, 5n);
    var v125 = BigInt;
    var v128 = v125.asIntN(1, (-123n));
    var v129 = __assert(v128, (-1n));
    var v137 = BigInt;
    var v140 = v137.asIntN(72, (-123n));
    var v141 = __assert(v140, (-123n));
}
function TestInt64LoweredOperations() {
    var v143 = BigInt;
    var v146 = v143.asIntN(64, 0n);
    var v147 = __assert(v146, 0n);
    var v149 = BigInt;
    var v153 = (15n + (-15n));
    var v154 = v149.asIntN(64, v153);
    var v155 = __assert(v154, 0n);
    var v157 = BigInt;
    var v161 = (0n + 0n);
    var v162 = v157.asIntN(64, v161);
    var v163 = __assert(v162, 0n);
    var v165 = BigInt;
    var v169 = (8n + 6n);
    var v170 = v165.asIntN(32, v169);
    var v171 = __assert(v170, 14n);
    var v173 = BigInt;
    var v177 = (1013n + (-200n));
    var v178 = v173.asIntN(10, v177);
    var v179 = __assert(v178, (-211n));
    var v181 = BigInt;
    var v185 = ((-319n) + 302n);
    var v186 = v181.asIntN(4, v185);
    var v187 = __assert(v186, (-1n));
    var v189 = BigInt;
    var v193 = (2n ** 100n);
    var v195 = (v193 + 64n);
    var v197 = (v195 - 32n);
    var v198 = v189.asIntN(64, v197);
    var v199 = __assert(v198, 32n);
    var v201 = BigInt;
    var v206 = (2n ** 100n);
    var v208 = (v206 + 64n);
    var v209 = (32n - v208);
    var v210 = v201.asIntN(64, v209);
    var v211 = __assert(v210, (-32n));
    var v213 = BigInt;
    var v217 = (800n - 789n);
    var v218 = v213.asIntN(4, v217);
    var v219 = __assert(v218, (-5n));
    var v221 = BigInt;
    var v225 = (789n - 800n);
    var v226 = v221.asIntN(4, v225);
    var v227 = __assert(v226, 5n);
    var v229 = 0;
    for (; (v229 < 2); (++v229)) {
        var v233 = 32n;
        var v235 = (v229 === 1);
        if (v235) {
            var v237 = BigInt;
            var v240 = (v233 + 3n);
            v233 = v237.asIntN(64, v240);
            var v243 = (v233 + (-8n));
            var v244 = (v243 + v233);
            var v245 = BigInt;
            var v247 = (v244 + v233);
            v233 = v245.asIntN(6, v247);
            var v250 = ((-9n) + v244);
            v233 = (v250 - v233);
            var v252 = BigInt;
            var v254 = (10000 * v229);
            v233 = v252.asIntN(v254, v233);
        }
        else {
            v233 = (v233 + 400n);
            var v260 = BigInt;
            var v263 = v260.asIntN(8, 500n);
            var v264 = (176n + v263);
            v233 = (v264 + v233);
        }
        var v267 = BigInt;
        var v269 = v267.asIntN(8, v233);
        var v270 = __assert(84n, v269);
    }
    var v271 = 7n;
    var v273 = 0;
    for (; (v273 < 10); (++v273)) {
        v271 = (v271 + 5n);
    }
    var v280 = BigInt;
    var v282 = v280.asIntN(6, v271);
    var v283 = __assert(v282, (-7n));
    var v284 = 7n;
    var v326 = [];
    var v360 = 0;
    var v286 = 0;
    for (; (v326[1000] = 1.1); (++v286)) {
        var v361 = (++v360);
        var v363 = (v360 > 1000);
        if (v363) {
            break;
        }
        var v290 = BigInt;
        var v293 = (v284 + 16n);
        v284 = v290.asIntN(4, v293);
    }
    var v296 = __assert(v284, 7n);
}
function OptimizeAndTest(v297) {
    var v298 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(v297) : undefined);
    var v300 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(null) : undefined);
    var v301 = deepEquals;
    var v302 = (typeof __native_PrepareFunctionForOptimization === "function" ? __native_PrepareFunctionForOptimization(v301) : undefined);
    var v303 = v297();
    var v304 = v297();
    var v305 = (typeof __native_OptimizeFunctionOnNextCall === "function" ? __native_OptimizeFunctionOnNextCall(v297) : undefined);
    var v306 = v297();
    var v308 = v297();
}
var v309 = OptimizeAndTest(TestAsIntN);
var v310 = OptimizeAndTest(TestInt64LoweredOperations);
