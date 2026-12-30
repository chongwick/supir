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
function foo(v282) {
    var v283 = (new Uint8Array(v282));
    var v281 = v283.length;
}
var v1 = 1;
try {
    var v3 = () => {
        var C = class C {
            a;
            static;
            constructor() {
                var v7 = this;
                var v6 = v1();
                var v8 = (v7.a = v6);
            }
        };
        var v9 = (new C());
    };
    var v10 = v3();
}
catch (__e2) {
}
try {
    var v14 = () => {
        var C_15 = class C_15 {
            a;
            static;
            constructor() {
                var v18 = this;
                var v17 = v1();
                var v19 = (v18.a = v17);
            }
        };
        var v20 = (new C_15());
    };
    var v21 = v14();
}
catch (__e13) {
}
try {
    var v25 = () => {
        var C_26 = class C_26 {
            a;
            get;
            constructor() {
                var v29 = this;
                var v28 = v1();
                var v30 = (v29.a = v28);
            }
        };
        var v31 = (new C_26());
    };
    var v32 = v25();
}
catch (__e24) {
}
try {
    var v36 = () => {
        var C_37 = class C_37 {
            a;
            get;
            constructor() {
                var v40 = this;
                var v39 = v1();
                var v41 = (v40.a = v39);
            }
        };
        var v42 = (new C_37());
    };
    var v43 = v36();
}
catch (__e35) {
}
try {
    var v47 = () => {
        var C_48 = class C_48 {
            a;
            set;
            constructor() {
                var v51 = this;
                var v50 = v1();
                var v52 = (v51.a = v50);
            }
        };
        var v53 = (new C_48());
    };
    var v54 = v47();
}
catch (__e46) {
}
try {
    var v58 = () => {
        var C_59 = class C_59 {
            a;
            set;
            constructor() {
                var v62 = this;
                var v61 = v1();
                var v63 = (v62.a = v61);
            }
        };
        var v64 = (new C_59());
    };
    var v65 = v58();
}
catch (__e57) {
}
try {
    var v69 = () => {
        var C_70 = class C_70 {
            a;
            async;
            constructor() {
                var v73 = this;
                var v72 = v1();
                var v74 = (v73.a = v72);
            }
        };
        var v75 = (new C_70());
    };
    var v76 = v69();
}
catch (__e68) {
}
try {
    var v80 = () => {
        var C_81 = class C_81 {
            a;
            async;
            constructor() {
                var v84 = this;
                var v83 = v1();
                var v85 = (v84.a = v83);
            }
        };
        var v86 = (new C_81());
    };
    var v87 = v80();
}
catch (__e79) {
}
try {
    var v91 = () => {
        var C_92 = class C_92 {
            static a;
            static;
        };
        var v93 = v1();
        var v94 = (C_92.a = v93);
    };
    var v95 = v91();
}
catch (__e90) {
}
try {
    var v99 = () => {
        var C_100 = class C_100 {
            static a;
            get;
        };
        var v101 = v1();
        var v102 = (C_100.a = v101);
    };
    var v295 = foo(100);
    var v103 = v295();
}
catch (__e98) {
}
try {
    var v107 = () => {
        var C_108 = class C_108 {
            static a;
            set;
        };
        var v109 = v1();
        var v110 = (C_108.a = v109);
    };
    var v111 = v107();
}
catch (__e106) {
}
try {
    var v115 = () => {
        var C_116 = class C_116 {
            static a;
            async;
        };
        var v117 = v1();
        var v118 = (C_116.a = v117);
    };
    var v119 = v115();
}
catch (__e114) {
}
try {
    var v240 = "O:23:\"RecursiveFilterIterator\":0:{}";
    try {
        var v252 = 1;
        try {
            var v268 = (v252 = undefined);
        }
        catch (__e267) {
        if ((typeof ReferenceError === "function" && __e267 instanceof ReferenceError)) {
            var v270 = __e267;
            var v272 = "NameError";
        }
        else {
            throw __e267;
        }
        }
        var v242 = ((typeof JSON === "undefined" ? undefined : JSON)?.parse?.(v240) ?? null);
        var v243 = ((typeof console === "undefined" ? undefined : console)?.log?.(v242) ?? null);
    }
    catch (__e241) {
    if ((typeof Error === "function" && __e241 instanceof Error)) {
        var v245 = __e241;
        var v300 = (v245?.constructor);
        var v246 = (v300?.name);
        var v248 = (v245?.message);
        __write(v246, ": ", v248, "\n");
    }
    else {
        throw __e241;
    }
    }
    var v123 = () => {
        var C_124 = class C_124 {
            static a;
            static static;
        };
        var v125 = v1();
        var v126 = (C_124.a = v125);
    };
    var v127 = v123();
}
catch (__e122) {
}
try {
    var v131 = () => {
        var C_132 = class C_132 {
            static a;
            static get;
        };
        var v133 = v1();
        var v134 = (C_132.a = v133);
    };
    var v135 = v131();
}
catch (__e130) {
}
try {
    var v139 = () => {
        var C_140 = class C_140 {
            static a;
            static get;
        };
        var v141 = v1();
        var v142 = (C_140.a = v141);
    };
    var v143 = v139();
}
catch (__e138) {
}
try {
    var v147 = () => {
        var C_148 = class C_148 {
            static a;
            static set;
        };
        var v149 = v1();
        var v150 = (C_148.a = v149);
    };
    var v151 = v147();
}
catch (__e146) {
}
try {
    var v155 = () => {
        var C_156 = class C_156 {
            static a;
            static set;
        };
        var v157 = v1();
        var v158 = (C_156.a = v157);
    };
    var v159 = v155();
}
catch (__e154) {
}
try {
    var v163 = () => {
        var C_164 = class C_164 {
            static a;
            static async;
        };
        var v165 = v1();
        var v166 = (C_164.a = v165);
    };
    var v167 = v163();
}
catch (__e162) {
}
try {
    var v171 = () => {
        var C_172 = class C_172 {
            static a;
            static async;
        };
        var v173 = v1();
        var v174 = (C_172.a = v173);
    };
    var v175 = v171();
}
catch (__e170) {
}
try {
    var v179 = () => {
        var v182 = eval("class C { static");
        return v182;
    };
    var v184 = v179();
}
catch (__e178) {
}
try {
    var v188 = () => {
        var v191 = eval("class C { get");
        return v191;
    };
    var v193 = v188();
}
catch (__e187) {
}
try {
    var v197 = () => {
        var v200 = eval("class C { set");
        return v200;
    };
    var v202 = v197();
}
catch (__e196) {
}
try {
    var v206 = () => {
        var v209 = eval("class C { async");
        return v209;
    };
    var v211 = v206();
}
catch (__e205) {
}
try {
    var v215 = () => {
        var v218 = eval("class C { static get");
        return v218;
    };
    var v220 = v215();
}
catch (__e214) {
}
try {
    var v224 = () => {
        var v227 = eval("class C { static set");
        return v227;
    };
    var v229 = v224();
}
catch (__e223) {
}
try {
    var v233 = () => {
        var v236 = eval("class C { static async");
        return v236;
    };
    var v238 = v233();
}
catch (__e232) {
}
