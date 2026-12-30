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
var v19 = null;
function late(v47, ...v48) {
    var v52 = inner();
    return v52;
    function inner() {
        var v50 = (v47 + v19);
        return v50;
        try {
            var v9 = (v2 % 3);
            switch (v9) {
                case (-2147483648):
                    var v21 = [];
                    console.log(v21);
                    var v40 = null;
                    var v35 = __push((v21 ??= []), v40);
            }
        }
        catch (__e7) {
            var v63 = __e7;
        }
    }
}
var v1 = [];
while ((v2 < 9)) {
    var v15 = __push((v1 ??= []), v2);
    var v42 = Infinity;
    var v22 = (-Infinity);
    var v25 = (v22 < 9);
    var v44 = late(v25);
    console.log(v44);
    v42 = 10;
    var v56 = [1, 2];
    console.log(v56);
    var v60 = late(...v56);
    console.log(v60);
    var v6 = (v2--);
    break;
    break;
    var v47 = null;
    v19 = (v47++);
}
v2 = false;
var v9 = (v2 % 3);
console.log(v9);
