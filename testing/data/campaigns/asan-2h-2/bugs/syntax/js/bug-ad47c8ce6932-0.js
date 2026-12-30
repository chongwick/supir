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
var obj = class obj extends __parent(typeof Uint8ClampedArray === "undefined" ? undefined : Uint8ClampedArray) {
    constructor() {
        var C = class C {
            get;
            set;
            static;
            async;
            accessor;
            static get;
            static set;
            static static;
            static async;
            static accessor;
        };
        var v49 = ({"maxByteLength": ""});
        var v50 = (new SharedArrayBuffer(8, v49));
        var v52 = super(v50);
    }
    defineProperty() {
        var v6 = null;
        var v76 = 0;
        var v55 = 1073741825;
        for (; ((v6 = "Bad!") < 3); (v55++)) {
            var v77 = (++v76);
            var v79 = (v76 > 1000);
            if (v79) {
                break;
            }
            var v59 = (super.length);
        }
        var v60 = SharedArrayBuffer;
        var v61 = this;
        var v62 = (v60.__proto__ = v61);
    }
};
function assert(v2) {
    var v3 = (!v2);
    if (v3) {
        var v7 = (new Error("Bad!"));
        throw v7;
    }
}
var v10 = (new Set());
var v11 = [];
var v13 = 0;
for (; (v13 < 3000); (v13++)) {
    var v17 = v11.push(v13);
    var v18 = v10.add(v13);
}
var v19 = 1000000;
var v70 = 0;
while (v11.length) {
    var v71 = (++v70);
    var v73 = (v70 > 1000);
    if (v73) {
        break;
    }
    var v22 = Math;
    var v23 = v22.random();
    var v25 = (v23 < 0.85);
    if (v25) {
        var v27 = v11.pop();
        var v28 = v10.delete(v27);
        var v29 = assert(v28);
        var v30 = v11.length;
        var v31 = v10.size;
        var v32 = (v30 === v31);
        var v33 = assert(v32);
    }
    else {
        var v44 = (new obj());
        var v45 = v44.defineProperty();
    }
}
