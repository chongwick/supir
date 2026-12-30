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
var v2 = null;
var v3 = ((typeof Date === "undefined" ? undefined : Date)?.now?.() ?? null);
var v128 = 3;
var v129 = v128;
var v17 = ["DATE_ATOM", v129, "DATE_ISO8601", "DATE_ISO8601_EXPANDED", "DATE_RFC822", "DATE_RFC850", "DATE_RFC1036", "DATE_RFC1123", "DATE_RFC2822", "DATE_RFC3339", "DATE_RFC3339_EXTENDED", "DATE_RSS", "DATE_W3C"];
for (var v19 of __values(v17)) {
    for (var v93 of __values(v17)) {
        var v41 = () => {
            return null;
        };
        var v144 = (typeof v93?.toLowerCase === "function" ? v93.toLowerCase() : null);
        var v145 = (typeof v2?.toLowerCase === "function" ? v2.toLowerCase() : null);
        var v94 = (typeof v144?.indexOf === "function" ? v144.indexOf(v145) : null);
        var v95 = ((typeof console === "undefined" ? undefined : console)?.log?.(v94) ?? null);
        var v146 = (typeof v93?.toLowerCase === "function" ? v93.toLowerCase() : null);
        var v147 = (typeof v2?.toLowerCase === "function" ? v2.toLowerCase() : null);
        var v97 = (typeof v146?.indexOf === "function" ? v146.indexOf(v147, 6) : null);
        var v98 = ((typeof console === "undefined" ? undefined : console)?.log?.(v97) ?? null);
    }
    var v20 = `${v19}:\t`;
    __write(v20);
    var v24 = ((typeof Date === "undefined" ? undefined : Date)?.now?.() ?? null);
    var v25 = (v24 === v3);
    var v28 = (v25 ? "OK" : "FAIL");
    var v30 = (String(v28) + String("\n"));
    __write(v30);
}
