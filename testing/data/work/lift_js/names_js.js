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
var v1 = [];
function empty_3f_(v3) {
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
var v18 = (delete v14["empty?"]);
var v20 = empty_3f_(0);
console.log(v20);
function save_21_(v23) {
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
var v38 = (delete v14["save!"]);
var v40 = save_21_(1);
console.log(v40);
function $x(v43) {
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
var v58 = (delete v14.$x);
var v60 = $x(2);
console.log(v60);
function _5c_Foo_5c_Bar(v63) {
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
var v78 = (delete v14["\\Foo\\Bar"]);
var v80 = _5c_Foo_5c_Bar(3);
console.log(v80);
function class_(v83) {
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
var v98 = (delete v14.class);
var v100 = class_(4);
console.log(v100);
function delete_(v103) {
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
var v118 = (delete v14.delete);
var v120 = delete_(5);
console.log(v120);
function v12_(v123) {
    return v123;
}
var v12__127 = class v12__127 {
    v12 = 1;
    static v12 = 2;
    v12() {
        return 3;
    }
    static v12() {
        return 3;
    }
};
v14 = (new v12__127());
var v136 = (v14.v12 = 4);
var v137 = (v14?.v12);
var v138 = (delete v14.v12);
var v140 = v12_(6);
console.log(v140);
function _9lives(v143) {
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
var v158 = (delete v14["9lives"]);
var v160 = _9lives(7);
console.log(v160);
function _(v163) {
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
var v178 = (delete v14[""]);
var v180 = _(8);
console.log(v180);
function arguments_(v183) {
    return v183;
}
var arguments__187 = class arguments__187 {
    arguments = 1;
    static arguments = 2;
    arguments() {
        return 3;
    }
    static arguments() {
        return 3;
    }
};
v14 = (new arguments__187());
var v196 = (v14.arguments = 4);
var v197 = (v14?.arguments);
var v198 = (delete v14.arguments);
var v200 = arguments_(9);
console.log(v200);
function eval_(v203) {
    return v203;
}
var eval__207 = class eval__207 {
    eval = 1;
    static eval = 2;
    eval() {
        return 3;
    }
    static eval() {
        return 3;
    }
};
v14 = (new eval__207());
var v216 = (v14.eval = 4);
var v217 = (v14?.eval);
var v218 = (delete v14.eval);
var v220 = eval_(10);
console.log(v220);
function await_(v223) {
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
var v238 = (delete v14.await);
var v240 = await_(11);
console.log(v240);
function Object_(v243) {
    return v243;
}
var Object__247 = class Object__247 {
    Object = 1;
    static Object = 2;
    Object() {
        return 3;
    }
    static Object() {
        return 3;
    }
};
v14 = (new Object__247());
var v256 = (v14.Object = 4);
var v257 = (v14?.Object);
var v258 = (delete v14.Object);
var v260 = Object_(12);
console.log(v260);
function __assert_(v263) {
    return v263;
}
var __assert__267 = class __assert__267 {
    __assert = 1;
    static __assert = 2;
    __assert() {
        return 3;
    }
    static __assert() {
        return 3;
    }
};
v14 = (new __assert__267());
var v276 = (v14.__assert = 4);
var v277 = (v14?.__assert);
var v278 = (delete v14.__assert);
var v280 = __assert_(13);
console.log(v280);
function caf_e9_(v283) {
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
var v298 = (delete v14["caf\xe9"]);
var v300 = caf_e9_(14);
console.log(v300);
function constructor(v303) {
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
var v318 = (delete v14.constructor);
var v320 = constructor(15);
console.log(v320);
function prototype(v323) {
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
var v338 = (delete v14.prototype);
var v340 = prototype(16);
console.log(v340);
function __proto__(v343) {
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
var v358 = (delete v14.__proto__);
var v360 = __proto__(17);
console.log(v360);
function _5b__5d__3d_(v363) {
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
var v378 = (delete v14["[]="]);
var v380 = _5b__5d__3d_(18);
console.log(v380);
function _2b_(v383) {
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
var v398 = (delete v14["+"]);
var v400 = _2b_(19);
console.log(v400);
function static_(v403) {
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
var v418 = (delete v14.static);
var v420 = static_(20);
console.log(v420);
function undefined_(v423) {
    return v423;
}
var undefined__427 = class undefined__427 {
    undefined = 1;
    static undefined = 2;
    undefined() {
        return 3;
    }
    static undefined() {
        return 3;
    }
};
v14 = (new undefined__427());
var v436 = (v14.undefined = 4);
var v437 = (v14?.undefined);
var v438 = (delete v14.undefined);
var v440 = undefined_(21);
console.log(v440);
function module_(v443) {
    return v443;
}
var module__447 = class module__447 {
    module = 1;
    static module = 2;
    module() {
        return 3;
    }
    static module() {
        return 3;
    }
};
v14 = (new module__447());
var v456 = (v14.module = 4);
var v457 = (v14?.module);
var v458 = (delete v14.module);
var v460 = module_(22);
console.log(v460);
if (false) {
    var v464 = (typeof empty_3f_ === "function" ? empty_3f_ : __missing)();
    var v466 = (typeof f === "function" ? f : __missing)({ "empty?": 1 });
    var v467 = (new empty_3f_());
    var v468 = empty_3f_["empty?"]();
    var v470 = (1)["empty?"]();
    var v471 = empty_3f_;
    var v472 = empty_3f_;
    var v473 = this;
    var v474 = (typeof empty_3f_ === "undefined" ? undefined : empty_3f_);
    var v475 = (typeof save_21_ === "function" ? save_21_ : __missing)();
    var v477 = (typeof f === "function" ? f : __missing)({ "save!": 1 });
    var v478 = (new save_21_());
    var v479 = save_21_["save!"]();
    var v481 = (1)["save!"]();
    var v482 = save_21_;
    var v483 = save_21_;
    var v484 = this;
    var v485 = (typeof save_21_ === "undefined" ? undefined : save_21_);
    var v486 = (typeof $x === "function" ? $x : __missing)();
    var v488 = (typeof f === "function" ? f : __missing)({ $x: 1 });
    var v489 = (new $x());
    var v490 = $x.$x();
    var v492 = (1).$x();
    var v493 = $x;
    var v494 = $x;
    var v495 = this;
    var v496 = (typeof $x === "undefined" ? undefined : $x);
    var v497 = (typeof _5c_Foo_5c_Bar === "function" ? _5c_Foo_5c_Bar : __missing)();
    var v499 = (typeof f === "function" ? f : __missing)({ "\\Foo\\Bar": 1 });
    var v500 = (new _5c_Foo_5c_Bar());
    var v501 = _5c_Foo_5c_Bar["\\Foo\\Bar"]();
    var v503 = (1)["\\Foo\\Bar"]();
    var v504 = _5c_Foo_5c_Bar;
    var v505 = _5c_Foo_5c_Bar;
    var v506 = this;
    var v507 = (typeof _5c_Foo_5c_Bar === "undefined" ? undefined : _5c_Foo_5c_Bar);
    var v508 = (typeof class_ === "function" ? class_ : __missing)();
    var v510 = (typeof f === "function" ? f : __missing)({ class: 1 });
    var v511 = (new class_());
    var v512 = class_.class();
    var v514 = (1).class();
    var v515 = class_;
    var v516 = class_;
    var v517 = this;
    var v518 = (typeof class_ === "undefined" ? undefined : class_);
    var v519 = (typeof delete_ === "function" ? delete_ : __missing)();
    var v521 = (typeof f === "function" ? f : __missing)({ delete: 1 });
    var v522 = (new delete_());
    var v523 = delete_.delete();
    var v525 = (1).delete();
    var v526 = delete_;
    var v527 = delete_;
    var v528 = this;
    var v529 = (typeof delete_ === "undefined" ? undefined : delete_);
    var v530 = (typeof v12 === "function" ? v12 : __missing)();
    var v532 = (typeof f === "function" ? f : __missing)({ v12: 1 });
    var v533 = (new v12());
    var v534 = v12.v12();
    var v536 = (1).v12();
    var v537 = v12;
    var v538 = v12;
    var v539 = this;
    var v540 = (typeof v12 === "undefined" ? undefined : v12);
    var v541 = (typeof _9lives === "function" ? _9lives : __missing)();
    var v543 = (typeof f === "function" ? f : __missing)({ "9lives": 1 });
    var v544 = (new _9lives());
    var v545 = _9lives["9lives"]();
    var v547 = (1)["9lives"]();
    var v548 = _9lives;
    var v549 = _9lives;
    var v550 = this;
    var v551 = (typeof _9lives === "undefined" ? undefined : _9lives);
    var v552 = (typeof _ === "function" ? _ : __missing)();
    var v554 = (typeof f === "function" ? f : __missing)({ "": 1 });
    var v555 = (new _());
    var v556 = _[""]();
    var v558 = (1)[""]();
    var v559 = _;
    var v560 = _;
    var v561 = this;
    var v562 = (typeof _ === "undefined" ? undefined : _);
    var v563 = (typeof arguments === "function" ? arguments : __missing)();
    var v565 = (typeof f === "function" ? f : __missing)({ arguments: 1 });
    var v566 = (new arguments());
    var v567 = arguments.arguments();
    var v569 = (1).arguments();
    var v570 = arguments;
    var v571 = undefined;
    var v572 = this;
    var v573 = (typeof arguments === "undefined" ? undefined : arguments);
    var v574 = eval();
    var v576 = (typeof f === "function" ? f : __missing)({ eval: 1 });
    var v577 = (new eval());
    var v578 = eval.eval();
    var v580 = (1).eval();
    var v581 = eval;
    var v582 = eval;
    var v583 = this;
    var v584 = (typeof eval === "undefined" ? undefined : eval);
    var v585 = (typeof await_ === "function" ? await_ : __missing)();
    var v587 = (typeof f === "function" ? f : __missing)({ await: 1 });
    var v588 = (new await_());
    var v589 = await_.await();
    var v591 = (1).await();
    var v592 = await_;
    var v593 = await_;
    var v594 = this;
    var v595 = (typeof await_ === "undefined" ? undefined : await_);
    var v596 = Object();
    var v598 = (typeof f === "function" ? f : __missing)({ Object: 1 });
    var v599 = (new Object());
    var v600 = Object.Object();
    var v602 = (1).Object();
    var v603 = Object;
    var v604 = Object;
    var v605 = this;
    var v606 = (typeof Object === "undefined" ? undefined : Object);
    var v607 = __assert();
    var v609 = (typeof f === "function" ? f : __missing)({ __assert: 1 });
    var v610 = (new __assert());
    var v611 = __assert.__assert();
    var v613 = (1).__assert();
    var v614 = __assert;
    var v615 = __assert;
    var v616 = this;
    var v617 = (typeof __assert === "undefined" ? undefined : __assert);
    var v618 = (typeof caf_e9_ === "function" ? caf_e9_ : __missing)();
    var v620 = (typeof f === "function" ? f : __missing)({ "caf\xe9": 1 });
    var v621 = (new caf_e9_());
    var v622 = caf_e9_["caf\xe9"]();
    var v624 = (1)["caf\xe9"]();
    var v625 = caf_e9_;
    var v626 = caf_e9_;
    var v627 = this;
    var v628 = (typeof caf_e9_ === "undefined" ? undefined : caf_e9_);
    var v629 = (typeof constructor === "function" ? constructor : __missing)();
    var v631 = (typeof f === "function" ? f : __missing)({ constructor: 1 });
    var v632 = (new constructor());
    var v633 = constructor.constructor();
    var v635 = (1).constructor();
    var v636 = constructor;
    var v637 = constructor;
    var v638 = this;
    var v639 = (typeof constructor === "undefined" ? undefined : constructor);
    var v640 = (typeof prototype === "function" ? prototype : __missing)();
    var v642 = (typeof f === "function" ? f : __missing)({ prototype: 1 });
    var v643 = (new prototype());
    var v644 = prototype.prototype();
    var v646 = (1).prototype();
    var v647 = prototype;
    var v648 = prototype;
    var v649 = this;
    var v650 = (typeof prototype === "undefined" ? undefined : prototype);
    var v651 = (typeof __proto__ === "function" ? __proto__ : __missing)();
    var v653 = (typeof f === "function" ? f : __missing)({ ["__proto__"]: 1 });
    var v654 = (new __proto__());
    var v655 = __proto__.__proto__();
    var v657 = (1).__proto__();
    var v658 = __proto__;
    var v659 = __proto__;
    var v660 = this;
    var v661 = (typeof __proto__ === "undefined" ? undefined : __proto__);
    var v662 = (typeof _5b__5d__3d_ === "function" ? _5b__5d__3d_ : __missing)();
    var v664 = (typeof f === "function" ? f : __missing)({ "[]=": 1 });
    var v665 = (new _5b__5d__3d_());
    var v666 = _5b__5d__3d_["[]="]();
    var v668 = (1)["[]="]();
    var v669 = _5b__5d__3d_;
    var v670 = _5b__5d__3d_;
    var v671 = this;
    var v672 = (typeof _5b__5d__3d_ === "undefined" ? undefined : _5b__5d__3d_);
    var v673 = (typeof _2b_ === "function" ? _2b_ : __missing)();
    var v675 = (typeof f === "function" ? f : __missing)({ "+": 1 });
    var v676 = (new _2b_());
    var v677 = _2b_["+"]();
    var v679 = (1)["+"]();
    var v680 = _2b_;
    var v681 = _2b_;
    var v682 = this;
    var v683 = (typeof _2b_ === "undefined" ? undefined : _2b_);
    var v684 = (typeof static_ === "function" ? static_ : __missing)();
    var v686 = (typeof f === "function" ? f : __missing)({ static: 1 });
    var v687 = (new static_());
    var v688 = static_.static();
    var v690 = (1).static();
    var v691 = static_;
    var v692 = static_;
    var v693 = this;
    var v694 = (typeof static_ === "undefined" ? undefined : static_);
    var v695 = undefined();
    var v697 = (typeof f === "function" ? f : __missing)({ undefined: 1 });
    var v698 = (new (undefined)());
    var v699 = undefined.undefined();
    var v701 = (1).undefined();
    var v702 = undefined;
    var v703 = undefined;
    var v704 = this;
    var v705 = (typeof undefined === "undefined" ? undefined : undefined);
    var v706 = (typeof module === "function" ? module : __missing)();
    var v708 = (typeof f === "function" ? f : __missing)({ module: 1 });
    var v709 = (new module());
    var v710 = module.module();
    var v712 = (1).module();
    var v713 = module;
    var v714 = module;
    var v715 = this;
    var v716 = (typeof module === "undefined" ? undefined : module);
}
