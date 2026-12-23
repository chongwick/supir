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
function __method(value, name) {
    var method = value === null || value === undefined ? undefined : value[name];
    return typeof method === "function" ? method.bind(value) : function () { return null; };
}
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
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
var v1 = "abc";
var v2 = null;
var v3 = 3;
var v4 = () => {
    return 7;
};
var K_7 = class K_7 {
};
var v32 = (typeof JSON === "undefined" ? undefined : JSON);
var v8 = (typeof v1?.toUpperCase === "function" ? v1.toUpperCase() : null);
var v9 = (typeof v4 === "function" ? v4 : __missing)();
var v11 = (typeof v1?.should === "function" ? v1.should(1) : null);
var v12 = (typeof v2?.["each?"] === "function" ? v2["each?"]() : null);
var v14 = __method(3, "times")();
var v16 = (typeof "x"?.length === "function" ? "x".length() : null);
var v17 = (typeof K_7?.missing === "function" ? K_7.missing() : null);
var v19 = (typeof v3 === "function" ? v3 : __missing)(1);
var v20 = (typeof v2 === "function" ? v2 : __missing)();
var v22 = (typeof null === "function" ? null : __missing)();
var v23 = (v2?.size);
var v25 = (v2?.[0]);
var v26 = (typeof nowhere === "undefined" ? undefined : nowhere);
var v27 = (typeof NO_SUCH === "undefined" ? undefined : NO_SUCH);
var v33 = [v8, v9, v11, v12, v14, v16, v17, v19, v20, v22, v23, v25, v26, v27];
var v34 = (typeof v32?.stringify === "function" ? v32.stringify(v33) : null);
console.log(v34);
var v28 = (new (__constructible(v3))());
var v36 = (typeof v28);
var v29 = (new (__constructible(v4))());
var v37 = (typeof v29);
var v30 = (new (__constructible(v2))());
var v38 = (typeof v30);
var v31 = (new (__constructible((typeof NoSuchClass === "undefined" ? undefined : NoSuchClass)))());
var v39 = (typeof v31);
console.log(v36, v37, v38, v39);
var v42 = (typeof f === "function" ? f : __missing)(...__values(v2));
