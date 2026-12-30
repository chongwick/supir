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
function __missing() {
    return null;
}
var TestFloat_1 = class TestFloat_1 {
    __float__() {
        var v3 = this;
        return 10.0;
    }
};
var v61 = function () {
    var v63 = eval("((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((((");
};
var v6 = v61;
var TestStrFloat_7 = class TestStrFloat_7 {
    __float__() {
        try {
            var v55 = function () {
                var v206 = function () {
                    var v208 = eval("'use strict';function _13_1_15_fun(eval) { }");
                };
                var v57 = eval("'use strict';function _13_1_15_fun(eval) { }");
            };
            var v58 = v55();
        }
        catch (__e54) {
        }
        var v9 = this;
        return "a";
    }
};
var v12 = TestStrFloat_7;
var TestNonFloat_13 = class TestNonFloat_13 {
    __float__() {
        var v15 = this;
        return 6;
    }
};
var v18 = TestNonFloat_13;
var Test_19 = class Test_19 {
};
var v20 = Test_19;
var v22 = (typeof v6 === "function" ? v6 : __missing)();
var v23 = v22;
var v24 = ("%.1f" - v23);
var v25 = v24;
var v27 = (typeof v6 === "function" ? v6 : __missing)();
var v28 = (v27 % null);
var v29 = v28;
try {
    var v33 = null;
}
catch (__e30) {
if ((typeof TypeError === "function" && __e30 instanceof TypeError)) {
    var v35 = __e30;
    var v37 = "TypeError";
}
else {
    throw __e30;
}
}
try {
    var v39 = (typeof v18 === "function" ? v18 : __missing)();
    var v40 = v39;
    var v41 = v40;
}
catch (__e38) {
if ((typeof TypeError === "function" && __e38 instanceof TypeError)) {
    var v43 = __e38;
    var v45 = "TypeError";
}
else {
    throw __e38;
}
}
try {
    var v47 = (typeof v20 === "function" ? v20 : __missing)();
    var v48 = v47;
    var v49 = v48;
}
catch (__e46) {
if ((typeof TypeError === "function" && __e46 instanceof TypeError)) {
    var v51 = __e46;
    var v53 = "TypeError";
}
else {
    throw __e46;
}
}
