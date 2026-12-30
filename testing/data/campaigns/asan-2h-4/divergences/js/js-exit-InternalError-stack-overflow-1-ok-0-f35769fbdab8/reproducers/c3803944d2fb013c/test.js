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
function __constructible(value) {
    try {
        Reflect.construct(Object, [], value);
        return value;
    } catch (error) {
        return Object;
    }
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
function __array(value) {
    if (value === null || value === undefined) {
        return [];
    }
    if (Array.isArray(value)) {
        return value;
    }
    if (typeof value !== "object") {
        return [value];
    }
    if (typeof value[Symbol.iterator] !== "function") {
        return Object.values(value);
    }
    var items = [];
    for (var item of value) {
        if (items.push(item) >= 65536) {
            break;
        }
    }
    return items;
}
var Transformation_2 = class Transformation_2 {
    q = null;
    r = null;
    s = null;
    t = null;
    constructor(v86, v87, v88, v89) {
        var v92 = null;
        var v93 = null;
        var v94 = null;
        var v95 = null;
        var v96 = null;
        var v91 = [v86, v87, v88, v89, 0];
        var v97 = ({0: v92, 1: v93, 2: v94, 3: v95, 4: v96} = (v91 ?? []));
        var v98 = this;
        var v99 = (v98.q = v92);
        var v100 = this;
        var v101 = (v100.r = v93);
        var v102 = this;
        var v103 = (v102.s = v94);
        var v104 = this;
        var v105 = (v104.t = v95);
        var v106 = this;
        var v107 = (v106.k = v96);
    }
    "next!"() {
        var v113 = this;
        var v109 = this;
        var v110 = (v109?.k);
        var v112 = (v110 + 1);
        var v114 = (v113.k = v112);
        var v115 = this;
        var v116 = (v115.q = v114);
        var v123 = this;
        var v118 = this;
        var v119 = (v118?.k);
        var v120 = (4 * v119);
        var v122 = (v120 + 2);
        var v124 = (v123.r = v122);
        var v126 = this;
        var v127 = (v126.s = 0);
        var v134 = this;
        var v129 = this;
        var v130 = (v129?.k);
        var v131 = (2 * v130);
        var v133 = (v131 + 1);
        var v135 = (v134.t = v133);
        var v136 = this;
        return v136;
    }
    extract(v139) {
        var v140 = this;
        var v141 = (v140?.q);
        var v142 = (v141 >> v139);
        var v143 = this;
        var v144 = (v143?.r);
        var v145 = (v142 + v144);
        var v146 = this;
        var v147 = (v146?.s);
        var v148 = (v147 * v139);
        var v149 = this;
        var v150 = (v149?.t);
        var v151 = (v148 + v150);
        var v152 = (v145 / v151);
        return v152;
    }
    compose(v155) {
        var v156 = this;
        var v157 = (v156?.constructor);
        var v158 = this;
        var v159 = (v158?.q);
        var v160 = (v155?.q);
        var v161 = (v159 * v160);
        var v162 = this;
        var v163 = (v162?.q);
        var v164 = (v155?.r);
        var v165 = (v163 * v164);
        var v166 = this;
        var v167 = (v166?.r);
        var v168 = (v155?.t);
        var v169 = (v167 * v168);
        var v170 = (v165 + v169);
        var v171 = this;
        var v172 = (v171?.s);
        var v173 = (v155?.q);
        var v174 = (v172 * v173);
        var v175 = this;
        var v176 = (v175?.t);
        var v177 = (v155?.s);
        var v178 = (v176 * v177);
        var v179 = (v174 + v178);
        var v180 = this;
        var v181 = (v180?.s);
        var v182 = (v155?.r);
        var v183 = (v181 * v182);
        var v184 = this;
        var v185 = (v184?.t);
        var v186 = (v155?.t);
        var v187 = (v185 * v186);
        var v188 = (v183 + v187);
        var v189 = (new (__constructible(v157))(v161, v170, v179, v188));
        return v189;
    }
    qrst(...v192) {
        var v194 = this;
        var v195 = v194;
        var v196 = this;
        return v196;
    }
};
var PiDigitSpigot_1 = class PiDigitSpigot_1 {
    constructor() {
        var v9 = this;
        var v8 = (new Transformation_2(1, 0, 0, 1));
        var v10 = (v9.z = v8);
        var v16 = this;
        var v15 = (new Transformation_2(0, 0, 0, 0));
        var v17 = (v16.x = v15);
        var v23 = this;
        var v22 = (new Transformation_2(0, 0, 0, 0));
        var v24 = (v23.inverse = v22);
    }
    "next!"() {
        var v30 = this;
        var v26 = this;
        var v27 = (v26?.z);
        var v29 = (typeof v27?.extract === "function" ? v27.extract(3) : null);
        var v31 = (v30.y = v29);
        var v34 = this;
        var v32 = this;
        var v33 = (v32?.y);
        var v35 = (typeof v34?.["safe?"] === "function" ? v34["safe?"](v33) : null);
        if (v35) {
            var v41 = this;
            var v39 = this;
            var v37 = this;
            var v38 = (v37?.y);
            var v40 = (typeof v39?.produce === "function" ? v39.produce(v38) : null);
            var v42 = (v41.z = v40);
            var v43 = this;
            var v44 = (v43?.y);
            return v44;
        }
        else {
            var v52 = this;
            var v50 = this;
            var v47 = this;
            var v48 = (v47?.x);
            var v49 = (typeof v48?.["next!"] === "function" ? v48["next!"]() : null);
            var v51 = (typeof v50?.consume === "function" ? v50.consume(v49) : null);
            var v53 = (v52.z = v51);
            var v54 = this;
            var v55 = (typeof v54?.["next!"] === "function" ? v54["next!"]() : null);
            return v55;
        }
    }
    "safe?"(v58) {
        var v59 = this;
        var v60 = (v59?.z);
        var v62 = (typeof v60?.extract === "function" ? v60.extract(4) : null);
        var v63 = (v58 == v62);
        return v63;
    }
    produce(v66) {
        var v67 = this;
        var v68 = (v67?.inverse);
        var v71 = ((-10) * v66);
        var v74 = (typeof v68?.qrst === "function" ? v68.qrst(10, v71, 0, 1) : null);
        var v75 = this;
        var v76 = (v75?.z);
        var v77 = (typeof v74?.compose === "function" ? v74.compose(v76) : null);
        return v77;
        function test_228(v229) {
            var v230 = __array(v229);
            var v231 = ((typeof Array === "undefined" ? undefined : Array)?.isArray?.(v230) ?? null);
            var v232 = ((typeof console === "undefined" ? undefined : console)?.log?.(v231) ?? null);
        }
    }
    consume(v80) {
        var v81 = this;
        var v82 = (v81?.z);
        var v83 = (typeof v82?.compose === "function" ? v82.compose(v80) : null);
        return v83;
    }
};
var v198 = 10;
var v199 = 2500;
var v200 = 0;
var v201 = (new PiDigitSpigot_1());
while ((v199 > 0)) {
    var v205 = (v199 >= v198);
    if (v205) {
        var v207 = () => {
            var v208 = (typeof v201?.["next!"] === "function" ? v201["next!"]() : null);
            __write(v208);
        };
        var v210 = v198;
        var v244 = 0;
        var v245 = v198;
        for (; (v244 < v245); v244 += 1) {
            var v249 = (typeof v207 === "function" ? v207 : __missing)(v244);
        }
        v200 += v198;
    }
    else {
        var v213 = () => {
            var v214 = (typeof v201?.["next!"] === "function" ? v201["next!"]() : null);
            __write(v214);
        };
        var v216 = v199;
        var v252 = 0;
        var v253 = v199;
        for (; (v252 < v253); v252 += 1) {
            var v257 = (typeof v213 === "function" ? v213 : __missing)(v252);
        }
        var v218 = () => {
            __write(" ");
        };
        var v217 = (v198 - v199);
        var v221 = v217;
        var v260 = 0;
        var v261 = v217;
        for (; (v260 < v261); v260 += 1) {
            var v265 = (typeof v218 === "function" ? v218 : __missing)(v260);
        }
        v200 += v199;
    }
    var v224 = (typeof v200?.toLocaleString === "function" ? v200.toLocaleString() : null);
    var v225 = (String("\t:") + String(v224));
    console.log(v225);
    v199 -= v198;
}
