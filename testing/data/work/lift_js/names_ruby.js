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
function __self(value) {
    if (typeof value === "function") {
        return value;
    }
    return value === null || value === undefined ? undefined : value.constructor;
}
var v1 = [];
function empty_3f__2(v3) {
    return v3;
}
var empty_3f__7 = class empty_3f__7 {
    "empty?" = 1;
    static "empty?" = 2;
    "empty?"() {
        return 3;
    }
    static "empty?"() {
        return 3;
    }
};
var v14 = (new empty_3f__7());
var v16 = (v14["empty?"] = 4);
var v17 = (v14?.["empty?"]);
var v18 = (delete v14?.["empty?"]);
var v20 = empty_3f__2(0);
console.log(v20);
function save_21__22(v23) {
    return v23;
}
var save_21__27 = class save_21__27 {
    "save!" = 1;
    static "save!" = 2;
    "save!"() {
        return 3;
    }
    static "save!"() {
        return 3;
    }
};
v14 = (new save_21__27());
var v36 = (v14["save!"] = 4);
var v37 = (v14?.["save!"]);
var v38 = (delete v14?.["save!"]);
var v40 = save_21__22(1);
console.log(v40);
function $x_42(v43) {
    return v43;
}
var $x_47 = class $x_47 {
    $x = 1;
    static $x = 2;
    $x() {
        return 3;
    }
    static $x() {
        return 3;
    }
};
v14 = (new $x_47());
var v56 = (v14.$x = 4);
var v57 = (v14?.$x);
var v58 = (delete v14?.$x);
var v60 = $x_42(2);
console.log(v60);
function _5c_Foo_5c_Bar_62(v63) {
    return v63;
}
var _5c_Foo_5c_Bar_67 = class _5c_Foo_5c_Bar_67 {
    "\\Foo\\Bar" = 1;
    static "\\Foo\\Bar" = 2;
    "\\Foo\\Bar"() {
        return 3;
    }
    static "\\Foo\\Bar"() {
        return 3;
    }
};
v14 = (new _5c_Foo_5c_Bar_67());
var v76 = (v14["\\Foo\\Bar"] = 4);
var v77 = (v14?.["\\Foo\\Bar"]);
var v78 = (delete v14?.["\\Foo\\Bar"]);
var v80 = _5c_Foo_5c_Bar_62(3);
console.log(v80);
function class__82(v83) {
    return v83;
}
var class__87 = class class__87 {
    class = 1;
    static class = 2;
    class() {
        return 3;
    }
    static class() {
        return 3;
    }
};
v14 = (new class__87());
var v96 = (v14.class = 4);
var v97 = (v14?.class);
var v98 = (delete v14?.class);
var v100 = class__82(4);
console.log(v100);
function delete__102(v103) {
    return v103;
}
var delete__107 = class delete__107 {
    delete = 1;
    static delete = 2;
    delete() {
        return 3;
    }
    static delete() {
        return 3;
    }
};
v14 = (new delete__107());
var v116 = (v14.delete = 4);
var v117 = (v14?.delete);
var v118 = (delete v14?.delete);
var v120 = delete__102(5);
console.log(v120);
function v12_122(v123) {
    return v123;
}
var v12_127 = class v12_127 {
    v12 = 1;
    static v12 = 2;
    v12() {
        return 3;
    }
    static v12() {
        return 3;
    }
};
v14 = (new v12_127());
var v136 = (v14.v12 = 4);
var v137 = (v14?.v12);
var v138 = (delete v14?.v12);
var v140 = v12_122(6);
console.log(v140);
function _9lives_142(v143) {
    return v143;
}
var _9lives_147 = class _9lives_147 {
    "9lives" = 1;
    static "9lives" = 2;
    "9lives"() {
        return 3;
    }
    static "9lives"() {
        return 3;
    }
};
v14 = (new _9lives_147());
var v156 = (v14["9lives"] = 4);
var v157 = (v14?.["9lives"]);
var v158 = (delete v14?.["9lives"]);
var v160 = _9lives_142(7);
console.log(v160);
function __162(v163) {
    return v163;
}
var __167 = class __167 {
    "" = 1;
    static "" = 2;
    ""() {
        return 3;
    }
    static ""() {
        return 3;
    }
};
v14 = (new __167());
var v176 = (v14[""] = 4);
var v177 = (v14?.[""]);
var v178 = (delete v14?.[""]);
var v180 = __162(8);
console.log(v180);
function arguments_182(v183) {
    return v183;
}
var arguments_187 = class arguments_187 {
    arguments = 1;
    static arguments = 2;
    arguments() {
        return 3;
    }
    static arguments() {
        return 3;
    }
};
v14 = (new arguments_187());
var v196 = (v14.arguments = 4);
var v197 = (v14?.arguments);
var v198 = (delete v14?.arguments);
var v200 = arguments_182(9);
console.log(v200);
function eval_202(v203) {
    return v203;
}
var eval_207 = class eval_207 {
    eval = 1;
    static eval = 2;
    eval() {
        return 3;
    }
    static eval() {
        return 3;
    }
};
v14 = (new eval_207());
var v216 = (v14.eval = 4);
var v217 = (v14?.eval);
var v218 = (delete v14?.eval);
var v220 = eval_202(10);
console.log(v220);
function await__222(v223) {
    return v223;
}
var await__227 = class await__227 {
    await = 1;
    static await = 2;
    await() {
        return 3;
    }
    static await() {
        return 3;
    }
};
v14 = (new await__227());
var v236 = (v14.await = 4);
var v237 = (v14?.await);
var v238 = (delete v14?.await);
var v240 = await__222(11);
console.log(v240);
function Object_242(v243) {
    return v243;
}
var Object_247 = class Object_247 {
    Object = 1;
    static Object = 2;
    Object() {
        return 3;
    }
    static Object() {
        return 3;
    }
};
v14 = (new Object_247());
var v256 = (v14.Object = 4);
var v257 = (v14?.Object);
var v258 = (delete v14?.Object);
var v260 = Object_242(12);
console.log(v260);
function __assert_262(v263) {
    return v263;
}
var __assert_267 = class __assert_267 {
    __assert = 1;
    static __assert = 2;
    __assert() {
        return 3;
    }
    static __assert() {
        return 3;
    }
};
v14 = (new __assert_267());
var v276 = (v14.__assert = 4);
var v277 = (v14?.__assert);
var v278 = (delete v14?.__assert);
var v280 = __assert_262(13);
console.log(v280);
function caf_e9__282(v283) {
    return v283;
}
var caf_e9__287 = class caf_e9__287 {
    "caf\xe9" = 1;
    static "caf\xe9" = 2;
    "caf\xe9"() {
        return 3;
    }
    static "caf\xe9"() {
        return 3;
    }
};
v14 = (new caf_e9__287());
var v296 = (v14["caf\xe9"] = 4);
var v297 = (v14?.["caf\xe9"]);
var v298 = (delete v14?.["caf\xe9"]);
var v300 = caf_e9__282(14);
console.log(v300);
function constructor_302(v303) {
    return v303;
}
var constructor_307 = class constructor_307 {
    ["constructor"] = 1;
    static ["constructor"] = 2;
    ["constructor"]() {
        return 3;
    }
    static constructor() {
        return 3;
    }
};
v14 = (new constructor_307());
var v316 = (v14.constructor = 4);
var v317 = (v14?.constructor);
var v318 = (delete v14?.constructor);
var v320 = constructor_302(15);
console.log(v320);
function prototype_322(v323) {
    return v323;
}
var prototype_327 = class prototype_327 {
    prototype = 1;
    static prototype_ = 2;
    prototype() {
        return 3;
    }
    static prototype_() {
        return 3;
    }
};
v14 = (new prototype_327());
var v336 = (v14.prototype = 4);
var v337 = (v14?.prototype);
var v338 = (delete v14?.prototype);
var v340 = prototype_322(16);
console.log(v340);
function __proto___342(v343) {
    return v343;
}
var __proto___347 = class __proto___347 {
    __proto__ = 1;
    static __proto__ = 2;
    __proto__() {
        return 3;
    }
    static __proto__() {
        return 3;
    }
};
v14 = (new __proto___347());
var v356 = (v14.__proto__ = 4);
var v357 = (v14?.__proto__);
var v358 = (delete v14?.__proto__);
var v360 = __proto___342(17);
console.log(v360);
function _5b__5d__3d__362(v363) {
    return v363;
}
var _5b__5d__3d__367 = class _5b__5d__3d__367 {
    "[]=" = 1;
    static "[]=" = 2;
    "[]="() {
        return 3;
    }
    static "[]="() {
        return 3;
    }
};
v14 = (new _5b__5d__3d__367());
var v376 = (v14["[]="] = 4);
var v377 = (v14?.["[]="]);
var v378 = (delete v14?.["[]="]);
var v380 = _5b__5d__3d__362(18);
console.log(v380);
function _2b__382(v383) {
    return v383;
}
var _2b__387 = class _2b__387 {
    "+" = 1;
    static "+" = 2;
    "+"() {
        return 3;
    }
    static "+"() {
        return 3;
    }
};
v14 = (new _2b__387());
var v396 = (v14["+"] = 4);
var v397 = (v14?.["+"]);
var v398 = (delete v14?.["+"]);
var v400 = _2b__382(19);
console.log(v400);
function static__402(v403) {
    return v403;
}
var static__407 = class static__407 {
    static = 1;
    static static = 2;
    static() {
        return 3;
    }
    static static() {
        return 3;
    }
};
v14 = (new static__407());
var v416 = (v14.static = 4);
var v417 = (v14?.static);
var v418 = (delete v14?.static);
var v420 = static__402(20);
console.log(v420);
function undefined_422(v423) {
    return v423;
}
var undefined_427 = class undefined_427 {
    undefined = 1;
    static undefined = 2;
    undefined() {
        return 3;
    }
    static undefined() {
        return 3;
    }
};
v14 = (new undefined_427());
var v436 = (v14.undefined = 4);
var v437 = (v14?.undefined);
var v438 = (delete v14?.undefined);
var v440 = undefined_422(21);
console.log(v440);
function module_442(v443) {
    return v443;
}
var module_447 = class module_447 {
    module = 1;
    static module = 2;
    module() {
        return 3;
    }
    static module() {
        return 3;
    }
};
v14 = (new module_447());
var v456 = (v14.module = 4);
var v457 = (v14?.module);
var v458 = (delete v14?.module);
var v460 = module_442(22);
console.log(v460);
if (false) {
    var v464 = (typeof empty_3f_ === "function" ? empty_3f_ : __missing)();
    var v466 = (typeof f === "function" ? f : __missing)({ "empty?": 1 });
    var v467 = (new (__constructible((typeof empty_3f_ === "undefined" ? undefined : empty_3f_)))());
    var v468 = ((typeof empty_3f_ === "undefined" ? undefined : empty_3f_)?.["empty?"]?.() ?? null);
    var v470 = __method(1, "empty?")();
    var v471 = (typeof empty_3f_ === "undefined" ? undefined : empty_3f_);
    var v472 = (typeof empty_3f_ === "undefined" ? undefined : empty_3f_);
    var v473 = this;
    var v474 = (typeof empty_3f_ === "undefined" ? undefined : empty_3f_);
    var v475 = (typeof save_21_ === "function" ? save_21_ : __missing)();
    var v477 = (typeof f === "function" ? f : __missing)({ "save!": 1 });
    var v478 = (new (__constructible((typeof save_21_ === "undefined" ? undefined : save_21_)))());
    var v479 = ((typeof save_21_ === "undefined" ? undefined : save_21_)?.["save!"]?.() ?? null);
    var v481 = __method(1, "save!")();
    var v482 = (typeof save_21_ === "undefined" ? undefined : save_21_);
    var v483 = (typeof save_21_ === "undefined" ? undefined : save_21_);
    var v484 = this;
    var v485 = (typeof save_21_ === "undefined" ? undefined : save_21_);
    var v486 = (typeof $x === "function" ? $x : __missing)();
    var v488 = (typeof f === "function" ? f : __missing)({ $x: 1 });
    var v489 = (new (__constructible((typeof $x === "undefined" ? undefined : $x)))());
    var v490 = ((typeof $x === "undefined" ? undefined : $x)?.$x?.() ?? null);
    var v492 = __method(1, "$x")();
    var v493 = (typeof $x === "undefined" ? undefined : $x);
    var v494 = (typeof $x === "undefined" ? undefined : $x);
    var v495 = this;
    var v496 = (typeof $x === "undefined" ? undefined : $x);
    var v497 = (typeof Bar === "function" ? Bar : __missing)();
    var v499 = (typeof f === "function" ? f : __missing)({ "\\Foo\\Bar": 1 });
    var v500 = (new (__constructible((typeof Bar === "undefined" ? undefined : Bar)))());
    var v501 = ((typeof Bar === "undefined" ? undefined : Bar)?.["\\Foo\\Bar"]?.() ?? null);
    var v503 = __method(1, "\\Foo\\Bar")();
    var v504 = (typeof Bar === "undefined" ? undefined : Bar);
    var v505 = (typeof Bar === "undefined" ? undefined : Bar);
    var v506 = this;
    var v507 = (typeof _5c_Foo_5c_Bar === "undefined" ? undefined : _5c_Foo_5c_Bar);
    var v508 = (typeof class_ === "function" ? class_ : __missing)();
    var v510 = (typeof f === "function" ? f : __missing)({ class: 1 });
    var v511 = (new (__constructible((typeof class_ === "undefined" ? undefined : class_)))());
    var v512 = ((typeof class_ === "undefined" ? undefined : class_)?.class?.() ?? null);
    var v514 = __method(1, "class")();
    var v515 = (typeof class_ === "undefined" ? undefined : class_);
    var v516 = (typeof class_ === "undefined" ? undefined : class_);
    var v517 = this;
    var v518 = (typeof class_ === "undefined" ? undefined : class_);
    var v519 = (typeof delete_ === "function" ? delete_ : __missing)();
    var v521 = (typeof f === "function" ? f : __missing)({ delete: 1 });
    var v522 = (new (__constructible((typeof delete_ === "undefined" ? undefined : delete_)))());
    var v523 = ((typeof delete_ === "undefined" ? undefined : delete_)?.delete?.() ?? null);
    var v525 = __method(1, "delete")();
    var v526 = (typeof delete_ === "undefined" ? undefined : delete_);
    var v527 = (typeof delete_ === "undefined" ? undefined : delete_);
    var v528 = this;
    var v529 = (typeof delete_ === "undefined" ? undefined : delete_);
    var v530 = (typeof v12 === "function" ? v12 : __missing)();
    var v532 = (typeof f === "function" ? f : __missing)({ v12: 1 });
    var v533 = (new (__constructible((typeof v12 === "undefined" ? undefined : v12)))());
    var v534 = ((typeof v12 === "undefined" ? undefined : v12)?.v12?.() ?? null);
    var v536 = __method(1, "v12")();
    var v537 = (typeof v12 === "undefined" ? undefined : v12);
    var v538 = (typeof v12 === "undefined" ? undefined : v12);
    var v539 = this;
    var v540 = (typeof v12 === "undefined" ? undefined : v12);
    var v541 = (typeof _9lives === "function" ? _9lives : __missing)();
    var v543 = (typeof f === "function" ? f : __missing)({ "9lives": 1 });
    var v544 = (new (__constructible((typeof _9lives === "undefined" ? undefined : _9lives)))());
    var v545 = ((typeof _9lives === "undefined" ? undefined : _9lives)?.["9lives"]?.() ?? null);
    var v547 = __method(1, "9lives")();
    var v548 = (typeof _9lives === "undefined" ? undefined : _9lives);
    var v549 = (typeof _9lives === "undefined" ? undefined : _9lives);
    var v550 = this;
    var v551 = (typeof _9lives === "undefined" ? undefined : _9lives);
    var v552 = (typeof _ === "function" ? _ : __missing)();
    var v554 = (typeof f === "function" ? f : __missing)({ "": 1 });
    var v555 = (new (__constructible((typeof _ === "undefined" ? undefined : _)))());
    var v556 = ((typeof _ === "undefined" ? undefined : _)?.[""]?.() ?? null);
    var v558 = __method(1, "")();
    var v559 = (typeof _ === "undefined" ? undefined : _);
    var v560 = (typeof _ === "undefined" ? undefined : _);
    var v561 = this;
    var v562 = (typeof _ === "undefined" ? undefined : _);
    var v563 = (typeof arguments === "function" ? arguments : __missing)();
    var v565 = (typeof f === "function" ? f : __missing)({ arguments: 1 });
    var v566 = (new (__constructible((typeof arguments === "undefined" ? undefined : arguments)))());
    var v567 = ((typeof arguments === "undefined" ? undefined : arguments)?.arguments?.() ?? null);
    var v569 = __method(1, "arguments")();
    var v570 = (typeof arguments === "undefined" ? undefined : arguments);
    var v571 = undefined;
    var v572 = this;
    var v573 = (typeof arguments === "undefined" ? undefined : arguments);
    var v574 = __missing();
    var v576 = (typeof f === "function" ? f : __missing)({ eval: 1 });
    var v577 = (new (__constructible((typeof eval === "undefined" ? undefined : eval)))());
    var v578 = ((typeof eval === "undefined" ? undefined : eval)?.eval?.() ?? null);
    var v580 = __method(1, "eval")();
    var v581 = (typeof eval === "undefined" ? undefined : eval);
    var v582 = (typeof eval === "undefined" ? undefined : eval);
    var v583 = this;
    var v584 = (typeof eval === "undefined" ? undefined : eval);
    var v585 = (typeof await_ === "function" ? await_ : __missing)();
    var v587 = (typeof f === "function" ? f : __missing)({ await: 1 });
    var v588 = (new (__constructible((typeof await_ === "undefined" ? undefined : await_)))());
    var v589 = ((typeof await_ === "undefined" ? undefined : await_)?.await?.() ?? null);
    var v591 = __method(1, "await")();
    var v592 = (typeof await_ === "undefined" ? undefined : await_);
    var v593 = (typeof await_ === "undefined" ? undefined : await_);
    var v594 = this;
    var v595 = (typeof await_ === "undefined" ? undefined : await_);
    var v596 = (typeof Object === "function" ? Object : __missing)();
    var v598 = (typeof f === "function" ? f : __missing)({ Object: 1 });
    var v599 = (new Object());
    var v600 = ((typeof Object === "undefined" ? undefined : Object)?.Object?.() ?? null);
    var v602 = __method(1, "Object")();
    var v603 = (typeof Object === "undefined" ? undefined : Object);
    var v604 = (typeof Object === "undefined" ? undefined : Object);
    var v605 = this;
    var v606 = (typeof Object === "undefined" ? undefined : Object);
    var v607 = __assert();
    var v609 = (typeof f === "function" ? f : __missing)({ __assert: 1 });
    var v610 = (new (__constructible((typeof __assert === "undefined" ? undefined : __assert)))());
    var v611 = ((typeof __assert === "undefined" ? undefined : __assert)?.__assert?.() ?? null);
    var v613 = __method(1, "__assert")();
    var v614 = (typeof __assert === "undefined" ? undefined : __assert);
    var v615 = (typeof __assert === "undefined" ? undefined : __assert);
    var v616 = this;
    var v617 = (typeof __assert === "undefined" ? undefined : __assert);
    var v618 = (typeof caf_e9_ === "function" ? caf_e9_ : __missing)();
    var v620 = (typeof f === "function" ? f : __missing)({ "caf\xe9": 1 });
    var v621 = (new (__constructible((typeof caf_e9_ === "undefined" ? undefined : caf_e9_)))());
    var v622 = ((typeof caf_e9_ === "undefined" ? undefined : caf_e9_)?.["caf\xe9"]?.() ?? null);
    var v624 = __method(1, "caf\xe9")();
    var v625 = (typeof caf_e9_ === "undefined" ? undefined : caf_e9_);
    var v626 = (typeof caf_e9_ === "undefined" ? undefined : caf_e9_);
    var v627 = this;
    var v628 = (typeof caf_e9_ === "undefined" ? undefined : caf_e9_);
    var v629 = (typeof constructor === "function" ? constructor : __missing)();
    var v631 = (typeof f === "function" ? f : __missing)({ constructor: 1 });
    var v632 = (new (__constructible((typeof constructor === "undefined" ? undefined : constructor)))());
    var v633 = ((typeof constructor === "undefined" ? undefined : constructor)?.constructor?.() ?? null);
    var v635 = __method(1, "constructor")();
    var v636 = (typeof constructor === "undefined" ? undefined : constructor);
    var v637 = (typeof constructor === "undefined" ? undefined : constructor);
    var v638 = this;
    var v639 = (typeof constructor === "undefined" ? undefined : constructor);
    var v640 = (typeof prototype === "function" ? prototype : __missing)();
    var v642 = (typeof f === "function" ? f : __missing)({ prototype: 1 });
    var v643 = (new (__constructible((typeof prototype === "undefined" ? undefined : prototype)))());
    var v644 = ((typeof prototype === "undefined" ? undefined : prototype)?.prototype?.() ?? null);
    var v646 = __method(1, "prototype")();
    var v647 = (typeof prototype === "undefined" ? undefined : prototype);
    var v648 = (typeof prototype === "undefined" ? undefined : prototype);
    var v649 = this;
    var v650 = (typeof prototype === "undefined" ? undefined : prototype);
    var v651 = (typeof __proto__ === "function" ? __proto__ : __missing)();
    var v653 = (typeof f === "function" ? f : __missing)({ ["__proto__"]: 1 });
    var v654 = (new (__constructible((typeof __proto__ === "undefined" ? undefined : __proto__)))());
    var v655 = ((typeof __proto__ === "undefined" ? undefined : __proto__)?.__proto__?.() ?? null);
    var v657 = __method(1, "__proto__")();
    var v658 = (typeof __proto__ === "undefined" ? undefined : __proto__);
    var v659 = (typeof __proto__ === "undefined" ? undefined : __proto__);
    var v660 = this;
    var v661 = (typeof __proto__ === "undefined" ? undefined : __proto__);
    var v662 = (typeof _5b__5d__3d_ === "function" ? _5b__5d__3d_ : __missing)();
    var v664 = (typeof f === "function" ? f : __missing)({ "[]=": 1 });
    var v665 = (new (__constructible((typeof _5b__5d__3d_ === "undefined" ? undefined : _5b__5d__3d_)))());
    var v666 = ((typeof _5b__5d__3d_ === "undefined" ? undefined : _5b__5d__3d_)?.["[]="]?.() ?? null);
    var v668 = __method(1, "[]=")();
    var v669 = (typeof _5b__5d__3d_ === "undefined" ? undefined : _5b__5d__3d_);
    var v670 = (typeof _5b__5d__3d_ === "undefined" ? undefined : _5b__5d__3d_);
    var v671 = this;
    var v672 = (typeof _5b__5d__3d_ === "undefined" ? undefined : _5b__5d__3d_);
    var v673 = (typeof _2b_ === "function" ? _2b_ : __missing)();
    var v675 = (typeof f === "function" ? f : __missing)({ "+": 1 });
    var v676 = (new (__constructible((typeof _2b_ === "undefined" ? undefined : _2b_)))());
    var v677 = ((typeof _2b_ === "undefined" ? undefined : _2b_)?.["+"]?.() ?? null);
    var v679 = __method(1, "+")();
    var v680 = (typeof _2b_ === "undefined" ? undefined : _2b_);
    var v681 = (typeof _2b_ === "undefined" ? undefined : _2b_);
    var v682 = this;
    var v683 = (typeof _2b_ === "undefined" ? undefined : _2b_);
    var v684 = (typeof static_ === "function" ? static_ : __missing)();
    var v686 = (typeof f === "function" ? f : __missing)({ static: 1 });
    var v687 = (new (__constructible(__self(this)))());
    var v688 = (__self(this)?.static?.() ?? null);
    var v690 = __method(1, "static")();
    var v691 = __self(this);
    var v692 = __self(this);
    var v693 = this;
    var v694 = (typeof static_ === "undefined" ? undefined : static_);
    var v695 = (typeof undefined === "function" ? undefined : __missing)();
    var v697 = (typeof f === "function" ? f : __missing)({ undefined: 1 });
    var v698 = (new (__constructible((typeof undefined === "undefined" ? undefined : undefined)))());
    var v699 = ((typeof undefined === "undefined" ? undefined : undefined)?.undefined?.() ?? null);
    var v701 = __method(1, "undefined")();
    var v702 = (typeof undefined === "undefined" ? undefined : undefined);
    var v703 = (typeof undefined === "undefined" ? undefined : undefined);
    var v704 = this;
    var v705 = (typeof undefined === "undefined" ? undefined : undefined);
    var v706 = (typeof module === "function" ? module : __missing)();
    var v708 = (typeof f === "function" ? f : __missing)({ module: 1 });
    var v709 = (new (__constructible((typeof module === "undefined" ? undefined : module)))());
    var v710 = ((typeof module === "undefined" ? undefined : module)?.module?.() ?? null);
    var v712 = __method(1, "module")();
    var v713 = (typeof module === "undefined" ? undefined : module);
    var v714 = (typeof module === "undefined" ? undefined : module);
    var v715 = this;
    var v716 = (typeof module === "undefined" ? undefined : module);
}
