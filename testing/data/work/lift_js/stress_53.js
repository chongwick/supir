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
function __cmp(left, right) {
    return left < right ? -1 : left > right ? 1 : 0;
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
var v173 = null;
var v1 = 12;
var v2 = 5;
var v3 = (v1 + v2);
console.log(v3);
var v5 = (v1 - v2);
console.log(v5);
var v7 = (v1 && v2);
console.log(v7);
var v8 = null;
while (((v173 = 0) < 6)) {
    var v178 = 0;
    var v183 = (v178 == 2);
    if (v183) {
        continue;
    }
    var v177 = (v173++);
    var v192 = (v173++);
}
var v9 = (v1 / v2);
console.log(v9);
var v79 = String(v1);
console.log(v79);
var v80 = null;
var v11 = (v1 % v80);
console.log(v11);
var v13 = (v1 ** v2);
console.log(v13);
var v15 = (String(v1) + String(v2));
console.log(v15);
var v87 = 12;
var v88 = 5;
var v109 = (v87 !== v88);
console.log(v109);
var v110 = null;
console.log(v110);
var v19 = (v1 + v2);
console.log(v19);
var v21 = (v1 === v2);
console.log(v21);
var v23 = (v1 !== v2);
console.log(v23);
var v25 = (v1 < v2);
console.log(v25);
var v27 = (v1 <= v2);
console.log(v27);
var v29 = (v1 > v2);
console.log(v29);
var v31 = (v1 >= v2);
console.log(v31);
var v33 = __cmp(v1, v2);
console.log(v33);
var v35 = (v1 && v2);
console.log(v35);
var v45 = (v1 ^ v2);
console.log(v45);
var v46 = null;
var v37 = (v46 || v2);
console.log(v37);
var v39 = (!v1 !== !v2);
console.log(v39);
var v41 = (v1 & v2);
console.log(v41);
var v43 = (v1 | v2);
console.log(v43);
var v47 = (v1 << v2);
console.log(v47);
var v49 = (v1 >> v2);
console.log(v49);
var v51 = (v1 >>> v2);
console.log(v51);
var v53 = (v1 ^ v2);
console.log(v53);
var v55 = (!v1);
console.log(v55);
var v57 = (~v1);
console.log(v57);
var v59 = (-v1);
console.log(v59);
var v61 = (+v1);
console.log(v61);
var v63 = (++v1);
console.log(v63);
var v65 = (--v1);
console.log(v65);
var v67 = (v1++);
console.log(v67);
var v69 = (v1--);
console.log(v69);
var v73 = (v1 ? v8 : "no");
console.log(v73);
var v74 = null;
var v75 = Math.trunc(Number(v1));
console.log(v75);
var v77 = Number(v1);
console.log(v77);
var v81 = Boolean(v1);
console.log(v81);
var v83 = Boolean(v1);
console.log(v83);
var v85 = Object(v1);
console.log(v85);
var v89 = (v87 + v88);
console.log(v89);
var v91 = (v87 - v88);
console.log(v91);
var v93 = (v87 * v88);
console.log(v93);
var v95 = (v87 / v88);
console.log(v95);
var v97 = (v87 % v88);
console.log(v97);
var v99 = (v87 ** v88);
console.log(v99);
var v101 = (String(v87) + String(v88));
console.log(v101);
var v103 = (v87 == v88);
console.log(v103);
var v105 = (v87 != v55);
console.log(v105);
var v107 = (v87 === v88);
console.log(v107);
var v111 = (v87 < v88);
console.log(v111);
var v113 = (v87 <= v88);
console.log(v113);
var v115 = (v87 > v88);
console.log(v115);
var v117 = (v87 >= v88);
console.log(v117);
var v125 = (!v87 !== !v88);
console.log(v125);
var v121 = (v87 && v88);
console.log(v121);
var v123 = (v74 || v88);
console.log(v123);
console.log(v125);
var v127 = (v87 & v88);
console.log(v127);
var v129 = (v87 | v88);
console.log(v129);
while ((v178 < 4)) {
    var v188 = (v173 > 3);
    if (v188) {
        break;
    }
    var v191 = (v178++);
}
var v131 = (v87 ^ v88);
console.log(v131);
var v133 = (v87 << v88);
console.log(v133);
var v135 = (v87 >> v88);
console.log(v135);
var v137 = (v87 >>> v88);
console.log(v137);
var v139 = (v87 ?? v88);
console.log(v139);
var v141 = (!v87);
console.log(v141);
var v143 = (~v87);
console.log(v143);
var v145 = (-v87);
console.log(v145);
var v147 = (+v87);
console.log(v147);
var v149 = (++v87);
console.log(v149);
var v151 = (--v87);
console.log(v151);
var v153 = (v87++);
console.log(v153);
var v155 = (v87--);
console.log(v155);
var v159 = (v87 ? "yes" : "no");
console.log(v159);
var v161 = Math.trunc(Number(v87));
console.log(v161);
var v163 = Number(v87);
console.log(v163);
var v165 = String(v87);
console.log(v165);
var v167 = Boolean(v87);
console.log(v167);
var v169 = __array(v87);
console.log(v169);
var v171 = Object(v87);
console.log(v171);
console.log(v173, v178);
