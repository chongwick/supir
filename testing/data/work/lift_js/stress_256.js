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
function __values(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (value instanceof Map) {
        return value.values();
    }
    if (typeof value[Symbol.iterator] === "function") {
        return value;
    }
    return typeof value === "object" ? Object.values(value) : [value];
}
var v4 = null;
var v34 = null;
var v57 = null;
function inner() {
    var v62 = null;
    var v65 = (v62 << v57);
    return v65;
}
var v1 = 0;
var v10 = 0;
function late(v62, ...v63) {
    var v67 = inner();
    return v67;
}
while (((v34 = [1, 2, 3, 4]) < Number.MAX_VALUE)) {
    var v14 = (v10++);
    var v15 = 0;
    var v29 = (v10++);
    var v36 = null;
    var v20 = (v36 == 2);
    if (v20) {
        continue;
    }
}
console.log(v10, v15);
var v2 = 0;
while ((v2 < (v4 = 10))) {
    var v35 = (v36) => {
        var v31 = 0;
        v31 += v36;
    };
    var v43 = (typeof v34?.each === "function" ? v34.each(v35) : null);
    v1 += v43;
    var v7 = v1;
    var v8 = (v2++);
    var v38 = (v36 == 2);
    if (v38) {
        continue;
        while ((v15 < 4)) {
            var v28 = (v15++);
            function* gen_44() {
                var v46 = (yield 1);
                var v48 = (yield ["key", v46]);
                var v50 = [2];
                var v51 = (yield* v50);
            }
            var v52 = gen_44();
            for (var v54 of __values(v52)) {
                console.log(v54);
            }
            var v70 = null;
            var v59 = late(1);
            console.log(v59);
            v57 = 10;
            var v71 = [1, v70];
            var v72 = v71.map(late);
            console.log(v72);
            var v75 = late(...v71);
            console.log(v75);
        }
    }
    var v25 = (v10 > v4);
    if (v25) {
        break;
    }
}
console.log(v1, v7);
