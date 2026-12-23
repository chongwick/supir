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
var C = class C {
    static async = 1;
    static async;
    constructor() {
    }
    __constructor() {
    }
    static async() {
    }
    static async async() {
    }
    static *async() {
    }
    static async *async() {
    }
    static get async() {
    }
    static async async() {
    }
    static *async() {
    }
    static async *async() {
    }
    static set async(__value) {
    }
    static async async() {
    }
    static *async() {
    }
    static async *async() {
    }
    static __constructor() {
    }
    static async __constructor() {
    }
    static *__constructor() {
    }
    static async *__constructor() {
    }
};
var v21 = (new C());
console.log("ok");
