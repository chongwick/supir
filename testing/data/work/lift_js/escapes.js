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
var v2 = JSON;
var v3 = v2.stringify("it's \"quoted\" `tick` ${x} $");
console.log(v3);
var v8 = JSON;
var v7 = `it's "quoted" \`tick\` \${x} $${"$"}it's "quoted" \`tick\` \${x} $$${1}{x}`;
var v9 = v8.stringify(v7);
console.log(v9);
var v12 = JSON;
var v13 = v12.stringify("back\\slash \\n \\");
console.log(v13);
var v18 = JSON;
var v17 = `back\\slash \\n \\${"$"}back\\slash \\n \\$${1}{x}`;
var v19 = v18.stringify(v17);
console.log(v19);
var v22 = JSON;
var v23 = v22.stringify("line\nfeed\r\t\x00\b\f\v");
console.log(v23);
var v28 = JSON;
var v27 = `line\nfeed\r\t\x00\b\f\v${"$"}line\nfeed\r\t\x00\b\f\v$${1}{x}`;
var v29 = v28.stringify(v27);
console.log(v29);
var v32 = JSON;
var v33 = v32.stringify("\u2028\u2029\ue000");
console.log(v33);
var v38 = JSON;
var v37 = `\u2028\u2029\ue000${"$"}\u2028\u2029\ue000$${1}{x}`;
var v39 = v38.stringify(v37);
console.log(v39);
var v42 = JSON;
var v43 = v42.stringify("caf\xe9 \ud83d\ude00 \ud800");
console.log(v43);
var v48 = JSON;
var v47 = `caf\xe9 \ud83d\ude00 \ud800${"$"}caf\xe9 \ud83d\ude00 \ud800$${1}{x}`;
var v49 = v48.stringify(v47);
console.log(v49);
var v52 = JSON;
var v53 = v52.stringify("*/ // <!-- -->");
console.log(v53);
var v58 = JSON;
var v57 = `*/ // <!-- -->${"$"}*/ // <!-- -->$${1}{x}`;
var v59 = v58.stringify(v57);
console.log(v59);
var v62 = JSON;
var v63 = v62.stringify("1\x002");
console.log(v63);
var v68 = JSON;
var v67 = `1\x002${"$"}1\x002$${1}{x}`;
var v69 = v68.stringify(v67);
console.log(v69);
var v72 = JSON;
var v73 = v72.stringify("\x00\x01\x02\x03\x04\x05\x06\x07\b\t\n\v\f\r\x0e\x0f\x10\x11\x12\x13\x14\x15\x16\x17\x18\x19\x1a\x1b\x1c\x1d\x1e\x1f !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~\x7f\x80\x81\x82\x83\x84\x85\x86\x87\x88\x89\x8a\x8b\x8c\x8d\x8e\x8f\x90\x91\x92\x93\x94\x95\x96\x97\x98\x99\x9a\x9b\x9c\x9d\x9e\x9f\xa0\xa1\xa2\xa3\xa4\xa5\xa6\xa7\xa8\xa9\xaa\xab\xac\xad\xae\xaf\xb0\xb1\xb2\xb3\xb4\xb5\xb6\xb7\xb8\xb9\xba\xbb\xbc\xbd\xbe\xbf\xc0\xc1\xc2\xc3\xc4\xc5\xc6\xc7\xc8\xc9\xca\xcb\xcc\xcd\xce\xcf\xd0\xd1\xd2\xd3\xd4\xd5\xd6\xd7\xd8\xd9\xda\xdb\xdc\xdd\xde\xdf\xe0\xe1\xe2\xe3\xe4\xe5\xe6\xe7\xe8\xe9\xea\xeb\xec\xed\xee\xef\xf0\xf1\xf2\xf3\xf4\xf5\xf6\xf7\xf8\xf9\xfa\xfb\xfc\xfd\xfe\xff");
console.log(v73);
