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
var v79 = null;
function classDeclaration_93() {
    var C_101 = class C_101 {
        _private_field;
        setField(v103) {
            var C_167 = class C_167 {
                async;
            };
            var v104 = this;
            var v105 = (v104._private_field = v103);
        }
        getField() {
            var v107 = this;
            var v108 = v107._private_field;
            return v108;
        }
    };
    var v110 = C_101.prototype;
    var v111 = v110.constructor;
    var v112 = C_101.prototype;
    var v113 = v112.constructor;
    var v114 = C_101.prototype;
    var v115 = v114.setField;
    var v116 = C_101.prototype;
    var v117 = v116.setField;
    var v118 = C_101.prototype;
    var v119 = v118.setField;
    var v120 = C_101.prototype;
    var v121 = v120.getField;
    return C_101;
}
function assert(v3, v4) {
    var v5 = (+v3);
    if (v5) {
        var v8 = `Assertion Failed: ${v4}`;
        var v9 = (new Error(v8));
        throw v9;
    }
}
function classDeclaration() {
    var C = class C {
        _private_field;
        setField(v13) {
            var v14 = this;
            var v15 = (v14._private_field = v13);
        }
        getField() {
            var v17 = this;
            var v18 = v17._private_field;
            return v18;
        }
    };
    var v20 = C.prototype;
    var v21 = v20.constructor;
    var v23 = C.prototype;
    var v24 = v23.constructor;
    var v26 = C.prototype;
    var v27 = v26.setField;
    for (var v182 in null) {
        var v183 = v182;
    }
    var v29 = C.prototype;
    var v30 = v29.setField;
    var v32 = C.prototype;
    var v33 = v32.setField;
    var v35 = C.prototype;
    var v36 = v35.getField;
    return v79;
}
var v41 = function (v42, v43) {
    var v44 = (v42 === v43);
    var v45 = `expected ${v43} but found ${v42}`;
    var v46 = assert(v44, v45);
};
var v48 = function (v49, v50) {
    try {
        var v154 = classDeclaration_93();
        var v162 = (new (v154)());
    }
    catch (__e51) {
        var v54 = __e51;
        var v55 = (typeof v50);
        var v57 = (v55 === "function");
        if (v57) {
            var v59 = __instanceof(v54, v50);
            var v60 = v50.name;
            var v61 = `expected to throw ${v60} but threw ${v54}`;
            var v62 = assert(v59, v61);
        }
        return;
    }
    var v66 = assert(false, "expected to throw, but no exception was thrown.");
};
var v39 = Object;
var v67 = ({"equals": v41, "throws": v48});
var v68 = v39.assign(assert, v67);
var v70 = classDeclaration();
var v71 = classDeclaration();
var v73 = 0;
for (; (v73 < 1000); (v73++)) {
    v79 = null;
    var v78 = (v73 % 2);
    if (v78) {
        v79 = (new (v70)());
        var v204 = ["1", "Math.PI", "NaN", "undefined", "null", "true", "false"];
        var v213 = ["<", "<=", ">", ">=", "==", "!=", "===", "!=="];
        var v214 = 0;
        for (var v216 of v213) {
            var v217 = `\n        function testPolymorphic(a, b) {\n            if (a ${v216} b) {\n                opaqueSideEffect()\n                return true;\n            }\n            return false;\n        }\n        noInline(testPolymorphic)`;
            var v218 = eval(v217);
            for (var v220 of v204) {
                for (var v222 of v204) {
                    var v223 = (v220 + v216);
                    var v224 = (v223 + v222);
                    var v225 = eval(v224);
                    var v226 = `\n            function testMonomorphic${v214}(a, b) {\n                if (a ${v216} b) {\n                    opaqueSideEffect()\n                    return true;\n                }\n                return false;\n            }\n            noInline(testMonomorphic${v214});\n\n            function testMonomorphicLeftConstant${v214}(b) {\n                if (${v220} ${v216} b) {\n                    opaqueSideEffect()\n                    return true;\n                }\n                return false;\n            }\n            noInline(testMonomorphicLeftConstant${v214});\n\n            function testMonomorphicRightConstant${v214}(a) {\n                if (a ${v216} ${v222}) {\n                    opaqueSideEffect()\n                    return true;\n                }\n                return false;\n            }\n            noInline(testMonomorphicRightConstant${v214});\n\n            for (let i = 0; i < 500; ++i) {\n                if (testMonomorphic${v214}(${v220}, ${v222}) !== ${v225})\n                    throw "Failed testMonomorphic${v214}(${v220}, ${v222})";\n                if (testMonomorphicLeftConstant${v214}(${v222}) !== ${v225})\n                    throw "Failed testMonomorphicLeftConstant${v214}(${v222})";\n                if (testMonomorphicRightConstant${v214}(${v220}) !== ${v225})\n                    throw "Failed testMonomorphicLeftConstant${v214}(${v220})";\n                if (testPolymorphic(${v220}, ${v222}) !== ${v225})\n                    throw "Failed polymorphicVersion(${v220}, ${v216}, ${v222}, expected result: ${v225})";\n            }\n            `;
                    var v227 = eval(v226);
                    var v228 = (++v214);
                }
            }
        }
    }
    else {
        v79 = (new (v71)());
    }
    var v84 = v79;
    var v86 = (String("test") + String(v73));
    var v87 = v84.setField(v86);
    var v88 = v84.getField();
    var v90 = (String("test") + String(v73));
    var v91 = assert.equals(v88, v90);
}
