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
function __take(values, kind) {
    var last = values[values.length - 1];
    return typeof last === kind && last !== null ? values.pop() : undefined;
}
function __parent(value) {
    if (value === null) {
        return value;
    }
    try {
        Reflect.construct(Object, [], value);
        if (value.prototype === null || typeof value.prototype === "object") {
            return value;
        }
    } catch (error) {
        return class {};
    }
    return class {};
}
var v3 = ({"k": 1});
var v4 = v3;
var v7 = ((v4 ??= [])["k"] = 2);
var v10 = null;
console.log(v10);
console.log("k");
var v65 = null;
var v106 = (v65 != null);
var v107 = (v4 != null);
var v108 = (v106 && v107);
var v109 = (0 != null);
var v17 = (v108 && v109);
console.log(v17);
var v19 = (!v3);
console.log(v19);
console.log("__FILE__");
var v23 = ({});
console.log(v23);
var v24 = null;
var v27 = null;
console.log(null);
var v31 = null;
__write(null);
console.log(1, (-7), 9223372036854775807, 1.5, (-0), Infinity, null, "text\n\"q\" $x #{y}", "caf\xe9 \u2603", "\x00\xff", true, false, "__FILE__");
console.log(1208925819614629174706176n);
var v50 = 2147483647;
var v51 = (-2147483648);
var v52 = Number.MAX_VALUE;
var v53 = Number.EPSILON;
var v54 = (-Infinity);
var v55 = "";
var v56 = "A".repeat(65536);
var v57 = [];
var Base = class Base {
};
var work = async function* work(v94) {
    var v95 = (await v94);
    var v96 = (yield v95);
    var p = v94;
yield p; await p; return p;
    switch (v96) {
        case 1:
            break;
    }
};
var Sink = class Sink extends __parent(Base) {
    ["constructor"] = 1;
    constructor(v63 = 1, ...v64) {
        var {k: v65} = __take(v64, "object") ?? {};
        var v66 = super(v63);
        var p = v63;
super.x = p; var q = new.target;
    }
    get a() {
        var v71 = 1;
        var v72 = undefined;
        var v73 = undefined;
        var v74 = (typeof super.a === "function" ? super.a(v71) : null);
        var p = v71;
super.x = p; var q = new.target;
    }
    set a(v79 = 1) {
        var v80 = undefined;
        var v81 = undefined;
        var v82 = super.a(v79);
        var p = v79;
super.x = p; var q = new.target;
    }
};
var Base = function Base() {};
var work = 1; var Sink = class Sink {};
var v103 = (new Sink());
