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
function __push(target, value) {
    if (Array.isArray(target)) {
        target.push(value);
    } else {
        target[Object.keys(target).length] = value;
    }
    return value;
}
var v90 = null;
var v12 = null;
function fact_44(v46 = 5) {
    var v86 = null;
    var v48 = null;
    v48 = (v46 * 9);
    var v76 = [];
    var v77 = 0;
    while ((v77 < v46)) {
        var v81 = (++v77);
        try {
            var v84 = (6 % 3);
            switch (v84) {
                case (v86 = 0):
                    continue;
                default:
                    var v65 = async (v67) => {
                        var v64 = 0;
                        v64 += v67;
                        var v70 = (v64 < 5);
                        if (v70) {
                            var v72 = v86(v67);
                        }
                        var v62 = (typeof strlen === "function" ? strlen : __missing)("builtin");
                        return v62;
                    };
                    console.log(v76);
                    var v95 = null;
                    var v75 = v65(2);
                    var v47 = (v95 <= v75);
                    if (v47) {
                        v48 = 1;
                    }
                    var v61 = "builtin";
                    var v90 = __push((v61 ??= []), v77);
            }
        }
        catch (__e82) {
            var v92 = __e82;
            break;
        }
        var v94 = (v77++);
    }
    console.log(v76);
    v95 = null;
    return v48;
}
var v1 = 0;
var v10 = 0;
__L11: while ((v10 < (v12 = 6))) {
    var v14 = (v10--);
    var v15 = 0;
    while ((v90 = (v15 < 4))) {
        var v20 = (v15 == 2);
        if (v20) {
            continue __L11;
            var v58 = fact_44(6);
            var v60 = __assert(v58, 720);
            console.log(v14);
        }
        else {
            var v25 = (v10 > 3);
            if (v25) {
                break __L11;
                var v36 = null;
                var v38 = (String(v36) + String(2));
                if (v38) {
                    continue;
                }
            }
        }
        var v28 = (v15++);
    }
    var v29 = (v10++);
}
console.log(v10, v15);
var v2 = 0;
while ((v2 < 10)) {
    var v35 = (v36) => {
        var v31 = 0;
        v31 += v36;
    };
    var v43 = (typeof null?.each === "function" ? null.each(v35) : null);
    v1 += v43;
    var v7 = v1;
    var v8 = (v2++);
}
var v46 = null;
var v48 = (v46 * 9);
console.log(v48, v7);
