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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
var v2 = null;
async function _2b_(v7, ...v8) {
    var v46 = null;
    var v47 = null;
    function inner() {
        while ((v47 < 9)) {
            var v51 = (++v47);
            try {
                var v54 = (v46 % 3);
                switch (v54) {
                    case 0:
                        continue;
                    default:
                        var v60 = __push((v54 ??= []), v47);
                }
            }
            catch (__e52) {
                var v67 = __e52;
            }
            break;
            var v64 = (v47++);
        }
        var v10 = (v7 + v2);
        return v10;
    }
    var v12 = inner();
    return v12;
    v46 = [];
    v47 = 0;
    console.log(v46);
}
var v4 = _2b_(1);
console.log(v4);
v2 = 10;
var v16 = [1, 2];
var v17 = v16.map(_2b_);
console.log(v17);
var v20 = _2b_(...v16);
console.log(v20);
