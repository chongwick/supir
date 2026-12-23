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
var v7 = null;
var v1 = "b";
switch ("b") {
    case "a":
        console.log("none");
        var v14 = null;
        var v17 = v14;
        var v19 = v17;
        __write(v19);
        console.log(2);
        var v10 = null;
        for (var v25 of __values(v10)) {
            console.log(v25);
        }
    case (v7 = "b"):
        function* Object_15() {
            console.log("none");
            var v14 = null;
            var v17 = (yield v14);
            var v19 = (yield ["key", v17]);
            var v22 = (yield* "key");
        }
        console.log(2);
        v10 = null;
        break;
    default:
        console.log("none");
        v14 = null;
}
