<?php
define('__HUGE_STR', str_repeat("A", 65536));
class __Thrown extends \Exception {
    public $value = null;
}
function __throwable($value) {
    if ($value instanceof \Throwable) {
        return $value;
    }
    $wrapped = new __Thrown(\is_scalar($value) ? (string) $value : \get_debug_type($value));
    $wrapped->value = $value;
    return $wrapped;
}
function __caught($error) {
    return $error instanceof __Thrown ? $error->value : $error;
}
function __assert($actual, $expected = null) {
    if (\func_num_args() < 2) {
        $same = (bool) $actual;
    } elseif (\is_array($actual) && \is_array($expected)) {
        $same = \count($actual) === \count($expected);
    } elseif (\is_array($actual) || \is_array($expected) || \is_object($actual) || \is_object($expected)) {
        $same = \gettype($actual) === \gettype($expected);
    } else {
        $same = $actual == $expected;
    }
    if (!$same) {
        echo "assertion mismatch\n";
    }
    return $same;
}
function __instanceof($value, $class) {
    if (\is_object($class)) {
        $class = \get_class($class);
    }
    return \is_object($value) && \is_string($class) && \is_a($value, $class);
}
function __clone($value) {
    if (!\is_object($value)) {
        return $value;
    }
    try {
        return clone $value;
    } catch (\Throwable $error) {
        return $value;
    }
}
function __ushr($value, $count) {
    $value = (int) $value;
    $count = (int) $count & 63;
    return $count === 0 ? $value : ($value >> $count) & (PHP_INT_MAX >> ($count - 1));
}
function __str($value) {
    if (\is_array($value)) {
        return 'Array(' . \count($value) . ')';
    }
    try {
        return (string) $value;
    } catch (\Throwable $error) {
        return \get_debug_type($value);
    }
}
function __iter($value) {
    if (\is_array($value) || \is_object($value)) {
        return $value;
    }
    return \is_string($value) && $value !== '' ? \str_split($value) : [];
}
function __fields($value) {
    if (\is_array($value) || $value instanceof \ArrayAccess) {
        return $value;
    }
    if ($value instanceof \Traversable) {
        $found = [];
        foreach ($value as $item) {
            $found[] = $item;
            if (\count($found) >= 1024) {
                break;
            }
        }
        return $found;
    }
    return \is_object($value) ? \get_object_vars($value) : [];
}
function __const($name) {
    try {
        return \defined($name) ? \constant($name) : $name;
    } catch (\Throwable $error) {
        return $name;
    }
}
function __key($value) {
    return \is_scalar($value) || $value === null ? $value : \get_debug_type($value);
}
function __classname($value) {
    return \is_object($value) || \is_string($value) ? $value : 'stdClass';
}
function __newable($value) {
    return \is_object($value) || \is_string($value) && \class_exists($value) ? $value : 'stdClass';
}
function __send($__receiver, $__member, ...$__arguments) {
    if (\is_object($__receiver)) {
        if (\is_callable([$__receiver, $__member])) {
            return $__receiver->{$__member}(...$__arguments);
        }
        $__found = \get_object_vars($__receiver)[$__member] ?? null;
    } elseif (\is_array($__receiver)) {
        $__found = $__receiver[$__member] ?? null;
    } else {
        $__found = \is_string($__receiver) && \class_exists($__receiver)
            && \is_callable([$__receiver, $__member]) ? [$__receiver, $__member] : null;
        return $__found === null ? null : $__found(...$__arguments);
    }
    return $__found instanceof \Closure ? $__found(...$__arguments) : null;
}
function __number($value) {
    if (!\is_string($value)) {
        return $value;
    }
    try {
        return \trim($value) === '' ? 0 : @($value + 0);
    } catch (\TypeError $error) {
        return NAN;
    }
}
function __repeat($value, $count) {
    $count = \is_scalar($count) ? \max(0, (int) $count) : 0;
    if (\is_array($value)) {
        $copies = $value === [] ? [] : \array_fill(0, \min($count, \intdiv(65536, \count($value)) + 1), \array_values($value));
        return \array_merge(...$copies);
    }
    $value = __str($value);
    return $value === '' ? '' : \str_repeat($value, \min($count, \intdiv(1048576, \strlen($value)) + 1));
}
function __prop_store($object, $name, $value) {
    if (\is_object($object)) {
        $object->{$name} = $value;
    }
    return $value;
}
$v1 = 1;
function each_with_index_p(&$v3) {
}
class each_with_index_p_4 {
    private $each_with_index_p;
    private const each_with_index_p = null;
    private $x;
    private const x = null;
    public function each_with_index_p($v6) {
        $v7 = null;
        $v8 = null;
    }
    public static function each_with_index_p_9($v10) {
        $v11 = null;
        $v12 = null;
    }
    public function get_each_with_index_p($v14) {
        $v15 = null;
        $v16 = null;
    }
    public static function get_each_with_index_p_17($v18) {
        $v19 = null;
        $v20 = null;
    }
    public function set_each_with_index_p($v22) {
        $v23 = null;
        $v24 = null;
    }
    public static function set_each_with_index_p_25($v26) {
        $v27 = null;
        $v28 = null;
    }
    public function __construct($v30) {
        $v31 = null;
        $v32 = null;
    }
    public function __construct_33($v34) {
        $v35 = null;
        $v36 = null;
    }
}
$v37 = each_with_index_p($v1);
$v38 = each_with_index_p($v1);
$v39 = each_with_index_p(each_with_index_p: $v1);
$v40 = $v1?->each_with_index_p($v1);
$v41 = each_with_index_p_4::each_with_index_p($v1);
$v42 = each_with_index_p_4::each_with_index_p($v1);
$v43 = (new each_with_index_p_4($v1));
$v44 = (new each_with_index_p_4($v1));
$v45 = each_with_index_p_4::$each_with_index_p;
$v46 = ($v1->each_with_index_p);
$v47 = (each_with_index_p_4::$each_with_index_p = $v1);
$v48 = ($v1->each_with_index_p += $v1);
$v49 = each_with_index_p_4::$each_with_index_p;
$v50 = $v1::$each_with_index_p;
$v51 = (each_with_index_p_4::$each_with_index_p = $v1);
$v52 = ($v1::$each_with_index_p += $v1);
$v53 = each_with_index_p_4::each_with_index_p;
$v54 = $v1::each_with_index_p;
$v55 = $v1;
$v56 = $v1;
$v57 = ($GLOBALS['each_with_index?'] ?? null);
$v58 = each_with_index_p_4::class;
$v59 = (isset($this) ? $this : null);
$v60 = (${'each_with_index?'} ?? null);
unset($v1->each_with_index_p);
try {
}
catch (each_with_index_p_4|Other) {
}
function push_bang(&$v65) {
}
class push_bang_66 {
    private $push_bang;
    private const push_bang = null;
    private $x;
    private const x = null;
    public function push_bang($v68) {
        $v69 = null;
        $v70 = null;
    }
    public static function push_bang_71($v72) {
        $v73 = null;
        $v74 = null;
    }
    public function get_push_bang($v76) {
        $v77 = null;
        $v78 = null;
    }
    public static function get_push_bang_79($v80) {
        $v81 = null;
        $v82 = null;
    }
    public function set_push_bang($v84) {
        $v85 = null;
        $v86 = null;
    }
    public static function set_push_bang_87($v88) {
        $v89 = null;
        $v90 = null;
    }
    public function __construct($v92) {
        $v93 = null;
        $v94 = null;
    }
    public function __construct_95($v96) {
        $v97 = null;
        $v98 = null;
    }
}
$v99 = push_bang($v1);
$v100 = push_bang($v1);
$v101 = push_bang(push_bang: $v1);
$v102 = $v1?->push_bang($v1);
$v103 = push_bang_66::push_bang($v1);
$v104 = push_bang_66::push_bang($v1);
$v105 = (new push_bang_66($v1));
$v106 = (new push_bang_66($v1));
$v107 = push_bang_66::$push_bang;
$v108 = ($v1->push_bang);
$v109 = (push_bang_66::$push_bang = $v1);
$v110 = ($v1->push_bang += $v1);
$v111 = push_bang_66::$push_bang;
$v112 = $v1::$push_bang;
$v113 = (push_bang_66::$push_bang = $v1);
$v114 = ($v1::$push_bang += $v1);
$v115 = push_bang_66::push_bang;
$v116 = $v1::push_bang;
$v117 = $v1;
$v118 = $v1;
$v119 = ($GLOBALS['push!'] ?? null);
$v120 = push_bang_66::class;
$v121 = (isset($this) ? $this : null);
$v122 = (${'push!'} ?? null);
unset($v1->push_bang);
try {
}
catch (push_bang_66|Other) {
}
function a_set(&$v127) {
}
class a_set_128 {
    private $a_set;
    private const a_set = null;
    private $x;
    private const x = null;
    public function a_set($v130) {
        $v131 = null;
        $v132 = null;
    }
    public static function a_set_133($v134) {
        $v135 = null;
        $v136 = null;
    }
    public function get_a_set($v138) {
        $v139 = null;
        $v140 = null;
    }
    public static function get_a_set_141($v142) {
        $v143 = null;
        $v144 = null;
    }
    public function set_a_set($v146) {
        $v147 = null;
        $v148 = null;
    }
    public static function set_a_set_149($v150) {
        $v151 = null;
        $v152 = null;
    }
    public function __construct($v154) {
        $v155 = null;
        $v156 = null;
    }
    public function __construct_157($v158) {
        $v159 = null;
        $v160 = null;
    }
}
$v161 = a_set($v1);
$v162 = a_set($v1);
$v163 = a_set(a_set: $v1);
$v164 = $v1?->a_set($v1);
$v165 = a_set_128::a_set($v1);
$v166 = a_set_128::a_set($v1);
$v167 = (new a_set_128($v1));
$v168 = (new a_set_128($v1));
$v169 = a_set_128::$a_set;
$v170 = ($v1->a_set);
$v171 = (a_set_128::$a_set = $v1);
$v172 = ($v1->a_set += $v1);
$v173 = a_set_128::$a_set;
$v174 = $v1::$a_set;
$v175 = (a_set_128::$a_set = $v1);
$v176 = ($v1::$a_set += $v1);
$v177 = a_set_128::a_set;
$v178 = $v1::a_set;
$v179 = $v1;
$v180 = $v1;
$v181 = ($GLOBALS['a='] ?? null);
$v182 = a_set_128::class;
$v183 = (isset($this) ? $this : null);
$v184 = (${'a='} ?? null);
unset($v1->a_set);
try {
}
catch (a_set_128|Other) {
}
function _x5b_x5d(&$v189) {
}
class _x5b_x5d_190 {
    private $_x5b_x5d;
    private const _x5b_x5d = null;
    private $x;
    private const x = null;
    public function _x5b_x5d($v192) {
        $v193 = null;
        $v194 = null;
    }
    public static function _x5b_x5d_195($v196) {
        $v197 = null;
        $v198 = null;
    }
    public function get__x5b_x5d($v200) {
        $v201 = null;
        $v202 = null;
    }
    public static function get__x5b_x5d_203($v204) {
        $v205 = null;
        $v206 = null;
    }
    public function set__x5b_x5d($v208) {
        $v209 = null;
        $v210 = null;
    }
    public static function set__x5b_x5d_211($v212) {
        $v213 = null;
        $v214 = null;
    }
    public function __construct($v216) {
        $v217 = null;
        $v218 = null;
    }
    public function __construct_219($v220) {
        $v221 = null;
        $v222 = null;
    }
}
$v223 = _x5b_x5d($v1);
$v224 = _x5b_x5d($v1);
$v225 = _x5b_x5d(_x5b_x5d: $v1);
$v226 = $v1?->_x5b_x5d($v1);
$v227 = _x5b_x5d_190::_x5b_x5d($v1);
$v228 = _x5b_x5d_190::_x5b_x5d($v1);
$v229 = (new _x5b_x5d_190($v1));
$v230 = (new _x5b_x5d_190($v1));
$v231 = _x5b_x5d_190::$_x5b_x5d;
$v232 = ($v1->_x5b_x5d);
$v233 = (_x5b_x5d_190::$_x5b_x5d = $v1);
$v234 = ($v1->_x5b_x5d += $v1);
$v235 = _x5b_x5d_190::$_x5b_x5d;
$v236 = $v1::$_x5b_x5d;
$v237 = (_x5b_x5d_190::$_x5b_x5d = $v1);
$v238 = ($v1::$_x5b_x5d += $v1);
$v239 = _x5b_x5d_190::_x5b_x5d;
$v240 = $v1::_x5b_x5d;
$v241 = $v1;
$v242 = $v1;
$v243 = ($GLOBALS['[]'] ?? null);
$v244 = _x5b_x5d_190::class;
$v245 = (isset($this) ? $this : null);
$v246 = (${'[]'} ?? null);
unset($v1->_x5b_x5d);
try {
}
catch (_x5b_x5d_190|Other) {
}
function _x2b(&$v251) {
}
class _x2b_252 {
    private $_x2b;
    private const _x2b = null;
    private $x;
    private const x = null;
    public function _x2b($v254) {
        $v255 = null;
        $v256 = null;
    }
    public static function _x2b_257($v258) {
        $v259 = null;
        $v260 = null;
    }
    public function get__x2b($v262) {
        $v263 = null;
        $v264 = null;
    }
    public static function get__x2b_265($v266) {
        $v267 = null;
        $v268 = null;
    }
    public function set__x2b($v270) {
        $v271 = null;
        $v272 = null;
    }
    public static function set__x2b_273($v274) {
        $v275 = null;
        $v276 = null;
    }
    public function __construct($v278) {
        $v279 = null;
        $v280 = null;
    }
    public function __construct_281($v282) {
        $v283 = null;
        $v284 = null;
    }
}
$v285 = _x2b($v1);
$v286 = _x2b($v1);
$v287 = _x2b(_x2b: $v1);
$v288 = $v1?->_x2b($v1);
$v289 = _x2b_252::_x2b($v1);
$v290 = _x2b_252::_x2b($v1);
$v291 = (new _x2b_252($v1));
$v292 = (new _x2b_252($v1));
$v293 = _x2b_252::$_x2b;
$v294 = ($v1->_x2b);
$v295 = (_x2b_252::$_x2b = $v1);
$v296 = ($v1->_x2b += $v1);
$v297 = _x2b_252::$_x2b;
$v298 = $v1::$_x2b;
$v299 = (_x2b_252::$_x2b = $v1);
$v300 = ($v1::$_x2b += $v1);
$v301 = _x2b_252::_x2b;
$v302 = $v1::_x2b;
$v303 = $v1;
$v304 = $v1;
$v305 = ($GLOBALS['+'] ?? null);
$v306 = _x2b_252::class;
$v307 = (isset($this) ? $this : null);
$v308 = (${'+'} ?? null);
unset($v1->_x2b);
try {
}
catch (_x2b_252|Other) {
}
function _Sjq(&$v313) {
}
class _Sjq_314 {
    private $_Sjq;
    private const _Sjq = null;
    private $x;
    private const x = null;
    public function _Sjq($v316) {
        $v317 = null;
        $v318 = null;
    }
    public static function _Sjq_319($v320) {
        $v321 = null;
        $v322 = null;
    }
    public function get__Sjq($v324) {
        $v325 = null;
        $v326 = null;
    }
    public static function get__Sjq_327($v328) {
        $v329 = null;
        $v330 = null;
    }
    public function set__Sjq($v332) {
        $v333 = null;
        $v334 = null;
    }
    public static function set__Sjq_335($v336) {
        $v337 = null;
        $v338 = null;
    }
    public function __construct($v340) {
        $v341 = null;
        $v342 = null;
    }
    public function __construct_343($v344) {
        $v345 = null;
        $v346 = null;
    }
}
$v347 = _Sjq($v1);
$v348 = _Sjq($v1);
$v349 = _Sjq(_Sjq: $v1);
$v350 = $v1?->_Sjq($v1);
$v351 = _Sjq_314::_Sjq($v1);
$v352 = _Sjq_314::_Sjq($v1);
$v353 = (new _Sjq_314($v1));
$v354 = (new _Sjq_314($v1));
$v355 = _Sjq_314::$_Sjq;
$v356 = ($v1->_Sjq);
$v357 = (_Sjq_314::$_Sjq = $v1);
$v358 = ($v1->_Sjq += $v1);
$v359 = _Sjq_314::$_Sjq;
$v360 = $v1::$_Sjq;
$v361 = (_Sjq_314::$_Sjq = $v1);
$v362 = ($v1::$_Sjq += $v1);
$v363 = _Sjq_314::_Sjq;
$v364 = $v1::_Sjq;
$v365 = $v1;
$v366 = $v1;
$v367 = ($GLOBALS['jq'] ?? null);
$v368 = _Sjq_314::class;
$v369 = (isset($this) ? $this : null);
$v370 = ($jq ?? null);
unset($v1->_Sjq);
try {
}
catch (_Sjq_314|Other) {
}
function class_(&$v375) {
}
class class__376 {
    private $class;
    private const class_ = null;
    private $x;
    private const x = null;
    public function class($v378) {
        $v379 = null;
        $v380 = null;
    }
    public static function class_381($v382) {
        $v383 = null;
        $v384 = null;
    }
    public function get_class($v386) {
        $v387 = null;
        $v388 = null;
    }
    public static function get_class_389($v390) {
        $v391 = null;
        $v392 = null;
    }
    public function set_class($v394) {
        $v395 = null;
        $v396 = null;
    }
    public static function set_class_397($v398) {
        $v399 = null;
        $v400 = null;
    }
    public function __construct($v402) {
        $v403 = null;
        $v404 = null;
    }
    public function __construct_405($v406) {
        $v407 = null;
        $v408 = null;
    }
}
$v409 = class_($v1);
$v410 = class_($v1);
$v411 = class_(class: $v1);
$v412 = $v1?->class($v1);
$v413 = class__376::class($v1);
$v414 = class__376::class($v1);
$v415 = (new class__376($v1));
$v416 = (new class__376($v1));
$v417 = class__376::$class;
$v418 = ($v1->class);
$v419 = (class__376::$class = $v1);
$v420 = ($v1->class += $v1);
$v421 = class__376::$class;
$v422 = $v1::$class;
$v423 = (class__376::$class = $v1);
$v424 = ($v1::$class += $v1);
$v425 = class__376::class;
$v426 = $v1::class;
$v427 = $v1;
$v428 = $v1;
$v429 = ($GLOBALS['class'] ?? null);
$v430 = class__376::class;
$v431 = (isset($this) ? $this : null);
$v432 = ($class ?? null);
unset($v1->class);
try {
}
catch (class__376|Other) {
}
function list_(&$v437) {
}
class list__438 {
    private $list;
    private const list = null;
    private $x;
    private const x = null;
    public function list($v440) {
        $v441 = null;
        $v442 = null;
    }
    public static function list_443($v444) {
        $v445 = null;
        $v446 = null;
    }
    public function get_list($v448) {
        $v449 = null;
        $v450 = null;
    }
    public static function get_list_451($v452) {
        $v453 = null;
        $v454 = null;
    }
    public function set_list($v456) {
        $v457 = null;
        $v458 = null;
    }
    public static function set_list_459($v460) {
        $v461 = null;
        $v462 = null;
    }
    public function __construct($v464) {
        $v465 = null;
        $v466 = null;
    }
    public function __construct_467($v468) {
        $v469 = null;
        $v470 = null;
    }
}
$v471 = list_($v1);
$v472 = list_($v1);
$v473 = list_(list: $v1);
$v474 = $v1?->list($v1);
$v475 = list__438::list($v1);
$v476 = list__438::list($v1);
$v477 = (new list__438($v1));
$v478 = (new list__438($v1));
$v479 = list__438::$list;
$v480 = ($v1->list);
$v481 = (list__438::$list = $v1);
$v482 = ($v1->list += $v1);
$v483 = list__438::$list;
$v484 = $v1::$list;
$v485 = (list__438::$list = $v1);
$v486 = ($v1::$list += $v1);
$v487 = list__438::list;
$v488 = $v1::list;
$v489 = $v1;
$v490 = $v1;
$v491 = ($GLOBALS['list'] ?? null);
$v492 = list__438::class;
$v493 = (isset($this) ? $this : null);
$v494 = ($list ?? null);
unset($v1->list);
try {
}
catch (list__438|Other) {
}
function print_(&$v499) {
}
class print__500 {
    private $print;
    private const print = null;
    private $x;
    private const x = null;
    public function print($v502) {
        $v503 = null;
        $v504 = null;
    }
    public static function print_505($v506) {
        $v507 = null;
        $v508 = null;
    }
    public function get_print($v510) {
        $v511 = null;
        $v512 = null;
    }
    public static function get_print_513($v514) {
        $v515 = null;
        $v516 = null;
    }
    public function set_print($v518) {
        $v519 = null;
        $v520 = null;
    }
    public static function set_print_521($v522) {
        $v523 = null;
        $v524 = null;
    }
    public function __construct($v526) {
        $v527 = null;
        $v528 = null;
    }
    public function __construct_529($v530) {
        $v531 = null;
        $v532 = null;
    }
}
$v533 = print_($v1);
$v534 = print_($v1);
$v535 = print_(print: $v1);
$v536 = $v1?->print($v1);
$v537 = print__500::print($v1);
$v538 = print__500::print($v1);
$v539 = (new print__500($v1));
$v540 = (new print__500($v1));
$v541 = print__500::$print;
$v542 = ($v1->print);
$v543 = (print__500::$print = $v1);
$v544 = ($v1->print += $v1);
$v545 = print__500::$print;
$v546 = $v1::$print;
$v547 = (print__500::$print = $v1);
$v548 = ($v1::$print += $v1);
$v549 = print__500::print;
$v550 = $v1::print;
$v551 = $v1;
$v552 = $v1;
$v553 = ($GLOBALS['print'] ?? null);
$v554 = print__500::class;
$v555 = (isset($this) ? $this : null);
$v556 = ($print ?? null);
unset($v1->print);
try {
}
catch (print__500|Other) {
}
function exit_(&$v561) {
}
class exit__562 {
    private $exit;
    private const exit = null;
    private $x;
    private const x = null;
    public function exit($v564) {
        $v565 = null;
        $v566 = null;
    }
    public static function exit_567($v568) {
        $v569 = null;
        $v570 = null;
    }
    public function get_exit($v572) {
        $v573 = null;
        $v574 = null;
    }
    public static function get_exit_575($v576) {
        $v577 = null;
        $v578 = null;
    }
    public function set_exit($v580) {
        $v581 = null;
        $v582 = null;
    }
    public static function set_exit_583($v584) {
        $v585 = null;
        $v586 = null;
    }
    public function __construct($v588) {
        $v589 = null;
        $v590 = null;
    }
    public function __construct_591($v592) {
        $v593 = null;
        $v594 = null;
    }
}
$v595 = exit_($v1);
$v596 = exit_($v1);
$v597 = exit_(exit: $v1);
$v598 = $v1?->exit($v1);
$v599 = exit__562::exit($v1);
$v600 = exit__562::exit($v1);
$v601 = (new exit__562($v1));
$v602 = (new exit__562($v1));
$v603 = exit__562::$exit;
$v604 = ($v1->exit);
$v605 = (exit__562::$exit = $v1);
$v606 = ($v1->exit += $v1);
$v607 = exit__562::$exit;
$v608 = $v1::$exit;
$v609 = (exit__562::$exit = $v1);
$v610 = ($v1::$exit += $v1);
$v611 = exit__562::exit;
$v612 = $v1::exit;
$v613 = $v1;
$v614 = $v1;
$v615 = ($GLOBALS['exit'] ?? null);
$v616 = exit__562::class;
$v617 = (isset($this) ? $this : null);
$v618 = ($exit ?? null);
unset($v1->exit);
try {
}
catch (exit__562|Other) {
}
function function_(&$v623) {
}
class function__624 {
    private $function;
    private const function = null;
    private $x;
    private const x = null;
    public function function($v626) {
        $v627 = null;
        $v628 = null;
    }
    public static function function_629($v630) {
        $v631 = null;
        $v632 = null;
    }
    public function get_function($v634) {
        $v635 = null;
        $v636 = null;
    }
    public static function get_function_637($v638) {
        $v639 = null;
        $v640 = null;
    }
    public function set_function($v642) {
        $v643 = null;
        $v644 = null;
    }
    public static function set_function_645($v646) {
        $v647 = null;
        $v648 = null;
    }
    public function __construct($v650) {
        $v651 = null;
        $v652 = null;
    }
    public function __construct_653($v654) {
        $v655 = null;
        $v656 = null;
    }
}
$v657 = function_($v1);
$v658 = function_($v1);
$v659 = function_(function: $v1);
$v660 = $v1?->function($v1);
$v661 = function__624::function($v1);
$v662 = function__624::function($v1);
$v663 = (new function__624($v1));
$v664 = (new function__624($v1));
$v665 = function__624::$function;
$v666 = ($v1->function);
$v667 = (function__624::$function = $v1);
$v668 = ($v1->function += $v1);
$v669 = function__624::$function;
$v670 = $v1::$function;
$v671 = (function__624::$function = $v1);
$v672 = ($v1::$function += $v1);
$v673 = function__624::function;
$v674 = $v1::function;
$v675 = $v1;
$v676 = $v1;
$v677 = ($GLOBALS['function'] ?? null);
$v678 = function__624::class;
$v679 = (isset($this) ? $this : null);
$v680 = ($function ?? null);
unset($v1->function);
try {
}
catch (function__624|Other) {
}
function self(&$v685) {
}
class self_ {
    private $self;
    private const self = null;
    private $x;
    private const x = null;
    public function self($v688) {
        $v689 = null;
        $v690 = null;
    }
    public static function self_691($v692) {
        $v693 = null;
        $v694 = null;
    }
    public function get_self($v696) {
        $v697 = null;
        $v698 = null;
    }
    public static function get_self_699($v700) {
        $v701 = null;
        $v702 = null;
    }
    public function set_self($v704) {
        $v705 = null;
        $v706 = null;
    }
    public static function set_self_707($v708) {
        $v709 = null;
        $v710 = null;
    }
    public function __construct($v712) {
        $v713 = null;
        $v714 = null;
    }
    public function __construct_715($v716) {
        $v717 = null;
        $v718 = null;
    }
}
$v719 = self($v1);
$v720 = self($v1);
$v721 = self(self: $v1);
$v722 = $v1?->self($v1);
$v723 = self_::self($v1);
$v724 = self_::self($v1);
$v725 = (new self_($v1));
$v726 = (new self_($v1));
$v727 = self_::$self;
$v728 = ($v1->self);
$v729 = (self_::$self = $v1);
$v730 = ($v1->self += $v1);
$v731 = self_::$self;
$v732 = $v1::$self;
$v733 = (self_::$self = $v1);
$v734 = ($v1::$self += $v1);
$v735 = self_::self;
$v736 = $v1::self;
$v737 = $v1;
$v738 = $v1;
$v739 = ($GLOBALS['self'] ?? null);
$v740 = 'self';
$v741 = (isset($this) ? $this : null);
$v742 = ($self ?? null);
unset($v1->self);
try {
}
catch (self_|Other) {
}
function static_(&$v747) {
}
class static__748 {
    private $static;
    private const static = null;
    private $x;
    private const x = null;
    public function static($v750) {
        $v751 = null;
        $v752 = null;
    }
    public static function static_753($v754) {
        $v755 = null;
        $v756 = null;
    }
    public function get_static($v758) {
        $v759 = null;
        $v760 = null;
    }
    public static function get_static_761($v762) {
        $v763 = null;
        $v764 = null;
    }
    public function set_static($v766) {
        $v767 = null;
        $v768 = null;
    }
    public static function set_static_769($v770) {
        $v771 = null;
        $v772 = null;
    }
    public function __construct($v774) {
        $v775 = null;
        $v776 = null;
    }
    public function __construct_777($v778) {
        $v779 = null;
        $v780 = null;
    }
}
$v781 = static_($v1);
$v782 = static_($v1);
$v783 = static_(static: $v1);
$v784 = $v1?->static($v1);
$v785 = static_::static($v1);
$v786 = static__748::static($v1);
$v787 = (new static_($v1));
$v788 = (new static__748($v1));
$v789 = static__748::$static;
$v790 = ($v1->static);
$v791 = (static__748::$static = $v1);
$v792 = ($v1->static += $v1);
$v793 = static__748::$static;
$v794 = $v1::$static;
$v795 = (static__748::$static = $v1);
$v796 = ($v1::$static += $v1);
$v797 = static__748::static;
$v798 = $v1::static;
$v799 = $v1;
$v800 = $v1;
$v801 = ($GLOBALS['static'] ?? null);
$v802 = 'static';
$v803 = (isset($this) ? $this : null);
$v804 = ($static ?? null);
unset($v1->static);
try {
}
catch (static_|Other) {
}
function parent(&$v809) {
}
class parent_ {
    private $parent;
    private const parent = null;
    private $x;
    private const x = null;
    public function parent($v812) {
        $v813 = null;
        $v814 = null;
    }
    public static function parent_815($v816) {
        $v817 = null;
        $v818 = null;
    }
    public function get_parent($v820) {
        $v821 = null;
        $v822 = null;
    }
    public static function get_parent_823($v824) {
        $v825 = null;
        $v826 = null;
    }
    public function set_parent($v828) {
        $v829 = null;
        $v830 = null;
    }
    public static function set_parent_831($v832) {
        $v833 = null;
        $v834 = null;
    }
    public function __construct($v836) {
        $v837 = null;
        $v838 = null;
    }
    public function __construct_839($v840) {
        $v841 = null;
        $v842 = null;
    }
}
$v843 = parent($v1);
$v844 = parent($v1);
$v845 = parent(parent: $v1);
$v846 = $v1?->parent($v1);
$v847 = parent_::parent($v1);
$v848 = parent_::parent($v1);
$v849 = (new parent_($v1));
$v850 = (new parent_($v1));
$v851 = parent_::$parent;
$v852 = ($v1->parent);
$v853 = (parent_::$parent = $v1);
$v854 = ($v1->parent += $v1);
$v855 = parent_::$parent;
$v856 = $v1::$parent;
$v857 = (parent_::$parent = $v1);
$v858 = ($v1::$parent += $v1);
$v859 = parent_::parent;
$v860 = $v1::parent;
$v861 = $v1;
$v862 = $v1;
$v863 = ($GLOBALS['parent'] ?? null);
$v864 = 'parent';
$v865 = (isset($this) ? $this : null);
$v866 = ($parent ?? null);
unset($v1->parent);
try {
}
catch (parent_|Other) {
}
function int(&$v871) {
}
class int_ {
    private $int;
    private const int = null;
    private $x;
    private const x = null;
    public function int($v874) {
        $v875 = null;
        $v876 = null;
    }
    public static function int_877($v878) {
        $v879 = null;
        $v880 = null;
    }
    public function get_int($v882) {
        $v883 = null;
        $v884 = null;
    }
    public static function get_int_885($v886) {
        $v887 = null;
        $v888 = null;
    }
    public function set_int($v890) {
        $v891 = null;
        $v892 = null;
    }
    public static function set_int_893($v894) {
        $v895 = null;
        $v896 = null;
    }
    public function __construct($v898) {
        $v899 = null;
        $v900 = null;
    }
    public function __construct_901($v902) {
        $v903 = null;
        $v904 = null;
    }
}
$v905 = int($v1);
$v906 = int($v1);
$v907 = int(int: $v1);
$v908 = $v1?->int($v1);
$v909 = int_::int($v1);
$v910 = int_::int($v1);
$v911 = (new int_($v1));
$v912 = (new int_($v1));
$v913 = int_::$int;
$v914 = ($v1->int);
$v915 = (int_::$int = $v1);
$v916 = ($v1->int += $v1);
$v917 = int_::$int;
$v918 = $v1::$int;
$v919 = (int_::$int = $v1);
$v920 = ($v1::$int += $v1);
$v921 = int_::int;
$v922 = $v1::int;
$v923 = $v1;
$v924 = $v1;
$v925 = ($GLOBALS['int'] ?? null);
$v926 = int_::class;
$v927 = (isset($this) ? $this : null);
$v928 = ($int ?? null);
unset($v1->int);
try {
}
catch (int_|Other) {
}
function Foo_Bar(&$v933) {
}
class Foo_Bar_934 {
    private $Foo_Bar;
    private const Foo_Bar = null;
    private $x;
    private const x = null;
    public function Foo_Bar($v936) {
        $v937 = null;
        $v938 = null;
    }
    public static function Foo_Bar_939($v940) {
        $v941 = null;
        $v942 = null;
    }
    public function get_Foo_Bar($v944) {
        $v945 = null;
        $v946 = null;
    }
    public static function get_Foo_Bar_947($v948) {
        $v949 = null;
        $v950 = null;
    }
    public function set_Foo_Bar($v952) {
        $v953 = null;
        $v954 = null;
    }
    public static function set_Foo_Bar_955($v956) {
        $v957 = null;
        $v958 = null;
    }
    public function __construct($v960) {
        $v961 = null;
        $v962 = null;
    }
    public function __construct_963($v964) {
        $v965 = null;
        $v966 = null;
    }
}
$v967 = Foo_Bar($v1);
$v968 = Foo_Bar($v1);
$v969 = Foo_Bar(Foo_Bar: $v1);
$v970 = $v1?->Foo_Bar($v1);
$v971 = Foo_Bar_934::Foo_Bar($v1);
$v972 = Foo_Bar_934::Foo_Bar($v1);
$v973 = (new Foo_Bar_934($v1));
$v974 = (new Foo_Bar_934($v1));
$v975 = Foo_Bar_934::$Foo_Bar;
$v976 = ($v1->Foo_Bar);
$v977 = (Foo_Bar_934::$Foo_Bar = $v1);
$v978 = ($v1->Foo_Bar += $v1);
$v979 = Foo_Bar_934::$Foo_Bar;
$v980 = $v1::$Foo_Bar;
$v981 = (Foo_Bar_934::$Foo_Bar = $v1);
$v982 = ($v1::$Foo_Bar += $v1);
$v983 = Foo_Bar_934::Foo_Bar;
$v984 = $v1::Foo_Bar;
$v985 = $v1;
$v986 = $v1;
$v987 = ($GLOBALS['Foo\\Bar'] ?? null);
$v988 = Foo_Bar_934::class;
$v989 = (isset($this) ? $this : null);
$v990 = (${'Foo\\Bar'} ?? null);
unset($v1->Foo_Bar);
try {
}
catch (Foo_Bar_934|Other) {
}
function Foo_x3a_x3aBar(&$v995) {
}
class Foo_x3a_x3aBar_996 {
    private $Foo_x3a_x3aBar;
    private const Foo_x3a_x3aBar = null;
    private $x;
    private const x = null;
    public function Foo_x3a_x3aBar($v998) {
        $v999 = null;
        $v1000 = parent_Foo::Bar;
    }
    public static function Foo_x3a_x3aBar_1001($v1002) {
        $v1003 = null;
        $v1004 = parent_Foo::Bar;
    }
    public function get_Foo_x3a_x3aBar($v1006) {
        $v1007 = null;
        $v1008 = parent_Foo::Bar;
    }
    public static function get_Foo_x3a_x3aBar_1009($v1010) {
        $v1011 = null;
        $v1012 = parent_Foo::Bar;
    }
    public function set_Foo_x3a_x3aBar($v1014) {
        $v1015 = null;
        $v1016 = parent_Foo::Bar;
    }
    public static function set_Foo_x3a_x3aBar_1017($v1018) {
        $v1019 = null;
        $v1020 = parent_Foo::Bar;
    }
    public function __construct($v1022) {
        $v1023 = null;
        $v1024 = parent_Foo::Bar;
    }
    public function __construct_1025($v1026) {
        $v1027 = null;
        $v1028 = parent_Foo::Bar;
    }
}
$v1029 = Foo_x3a_x3aBar($v1);
$v1030 = Foo_x3a_x3aBar($v1);
$v1031 = Foo_x3a_x3aBar(Foo_x3a_x3aBar: $v1);
$v1032 = $v1?->Foo_x3a_x3aBar($v1);
$v1033 = Foo_x3a_x3aBar_996::Foo_x3a_x3aBar($v1);
$v1034 = Foo_x3a_x3aBar_996::Foo_x3a_x3aBar($v1);
$v1035 = (new Foo_x3a_x3aBar_996($v1));
$v1036 = (new Foo_x3a_x3aBar_996($v1));
$v1037 = Foo_x3a_x3aBar_996::$Foo_x3a_x3aBar;
$v1038 = ($v1->Foo_x3a_x3aBar);
$v1039 = (Foo_x3a_x3aBar_996::$Foo_x3a_x3aBar = $v1);
$v1040 = ($v1->Foo_x3a_x3aBar += $v1);
$v1041 = Foo_x3a_x3aBar_996::$Foo_x3a_x3aBar;
$v1042 = $v1::$Foo_x3a_x3aBar;
$v1043 = (Foo_x3a_x3aBar_996::$Foo_x3a_x3aBar = $v1);
$v1044 = ($v1::$Foo_x3a_x3aBar += $v1);
$v1045 = Foo_x3a_x3aBar_996::Foo_x3a_x3aBar;
$v1046 = $v1::Foo_x3a_x3aBar;
$v1047 = $v1;
$v1048 = $v1;
$v1049 = ($GLOBALS['Foo::Bar'] ?? null);
$v1050 = Foo_x3a_x3aBar_996::class;
$v1051 = (isset($this) ? $this : null);
$v1052 = (${'Foo::Bar'} ?? null);
unset($v1->Foo_x3a_x3aBar);
try {
}
catch (Foo_x3a_x3aBar_996|Other) {
}
function caf_xe9(&$v1057) {
}
class caf_xe9_1058 {
    private $caf_xe9;
    private const caf_xe9 = null;
    private $x;
    private const x = null;
    public function caf_xe9($v1060) {
        $v1061 = null;
        $v1062 = null;
    }
    public static function caf_xe9_1063($v1064) {
        $v1065 = null;
        $v1066 = null;
    }
    public function get_caf_xe9($v1068) {
        $v1069 = null;
        $v1070 = null;
    }
    public static function get_caf_xe9_1071($v1072) {
        $v1073 = null;
        $v1074 = null;
    }
    public function set_caf_xe9($v1076) {
        $v1077 = null;
        $v1078 = null;
    }
    public static function set_caf_xe9_1079($v1080) {
        $v1081 = null;
        $v1082 = null;
    }
    public function __construct($v1084) {
        $v1085 = null;
        $v1086 = null;
    }
    public function __construct_1087($v1088) {
        $v1089 = null;
        $v1090 = null;
    }
}
$v1091 = caf_xe9($v1);
$v1092 = caf_xe9($v1);
$v1093 = caf_xe9(caf_xe9: $v1);
$v1094 = $v1?->caf_xe9($v1);
$v1095 = caf_xe9_1058::caf_xe9($v1);
$v1096 = caf_xe9_1058::caf_xe9($v1);
$v1097 = (new caf_xe9_1058($v1));
$v1098 = (new caf_xe9_1058($v1));
$v1099 = caf_xe9_1058::$caf_xe9;
$v1100 = ($v1->caf_xe9);
$v1101 = (caf_xe9_1058::$caf_xe9 = $v1);
$v1102 = ($v1->caf_xe9 += $v1);
$v1103 = caf_xe9_1058::$caf_xe9;
$v1104 = $v1::$caf_xe9;
$v1105 = (caf_xe9_1058::$caf_xe9 = $v1);
$v1106 = ($v1::$caf_xe9 += $v1);
$v1107 = caf_xe9_1058::caf_xe9;
$v1108 = $v1::caf_xe9;
$v1109 = $v1;
$v1110 = $v1;
$v1111 = ($GLOBALS["caf\xc3\xa9"] ?? null);
$v1112 = caf_xe9_1058::class;
$v1113 = (isset($this) ? $this : null);
$v1114 = (${"caf\xc3\xa9"} ?? null);
unset($v1->caf_xe9);
try {
}
catch (caf_xe9_1058|Other) {
}
function __1118(&$v1119) {
}
class _ {
    private $_;
    private const _ = null;
    private $x;
    private const x = null;
    public function _($v1122) {
        $v1123 = null;
        $v1124 = null;
    }
    public static function __1125($v1126) {
        $v1127 = null;
        $v1128 = null;
    }
    public function get__($v1130) {
        $v1131 = null;
        $v1132 = null;
    }
    public static function get___1133($v1134) {
        $v1135 = null;
        $v1136 = null;
    }
    public function set__($v1138) {
        $v1139 = null;
        $v1140 = null;
    }
    public static function set___1141($v1142) {
        $v1143 = null;
        $v1144 = null;
    }
    public function __construct($v1146) {
        $v1147 = null;
        $v1148 = null;
    }
    public function __construct_1149($v1150) {
        $v1151 = null;
        $v1152 = null;
    }
}
$v1153 = __1118($v1);
$v1154 = __1118($v1);
$v1155 = __1118(_: $v1);
$v1156 = $v1?->_($v1);
$v1157 = _::_($v1);
$v1158 = _::_($v1);
$v1159 = (new _($v1));
$v1160 = (new _($v1));
$v1161 = _::$_;
$v1162 = ($v1->_);
$v1163 = (_::$_ = $v1);
$v1164 = ($v1->_ += $v1);
$v1165 = _::$_;
$v1166 = $v1::$_;
$v1167 = (_::$_ = $v1);
$v1168 = ($v1::$_ += $v1);
$v1169 = _::_;
$v1170 = $v1::_;
$v1171 = $v1;
$v1172 = $v1;
$v1173 = ($GLOBALS[''] ?? null);
$v1174 = _::class;
$v1175 = (isset($this) ? $this : null);
$v1176 = (${''} ?? null);
unset($v1->_);
try {
}
catch (_|Other) {
}
function _9lives(&$v1181) {
}
class _9lives_1182 {
    private $_9lives;
    private const _9lives = null;
    private $x;
    private const x = null;
    public function _9lives($v1184) {
        $v1185 = null;
        $v1186 = null;
    }
    public static function _9lives_1187($v1188) {
        $v1189 = null;
        $v1190 = null;
    }
    public function get__9lives($v1192) {
        $v1193 = null;
        $v1194 = null;
    }
    public static function get__9lives_1195($v1196) {
        $v1197 = null;
        $v1198 = null;
    }
    public function set__9lives($v1200) {
        $v1201 = null;
        $v1202 = null;
    }
    public static function set__9lives_1203($v1204) {
        $v1205 = null;
        $v1206 = null;
    }
    public function __construct($v1208) {
        $v1209 = null;
        $v1210 = null;
    }
    public function __construct_1211($v1212) {
        $v1213 = null;
        $v1214 = null;
    }
}
$v1215 = _9lives($v1);
$v1216 = _9lives($v1);
$v1217 = _9lives(_9lives: $v1);
$v1218 = $v1?->_9lives($v1);
$v1219 = _9lives_1182::_9lives($v1);
$v1220 = _9lives_1182::_9lives($v1);
$v1221 = (new _9lives_1182($v1));
$v1222 = (new _9lives_1182($v1));
$v1223 = _9lives_1182::$_9lives;
$v1224 = ($v1->_9lives);
$v1225 = (_9lives_1182::$_9lives = $v1);
$v1226 = ($v1->_9lives += $v1);
$v1227 = _9lives_1182::$_9lives;
$v1228 = $v1::$_9lives;
$v1229 = (_9lives_1182::$_9lives = $v1);
$v1230 = ($v1::$_9lives += $v1);
$v1231 = _9lives_1182::_9lives;
$v1232 = $v1::_9lives;
$v1233 = $v1;
$v1234 = $v1;
$v1235 = ($GLOBALS['9lives'] ?? null);
$v1236 = _9lives_1182::class;
$v1237 = (isset($this) ? $this : null);
$v1238 = (${'9lives'} ?? null);
unset($v1->_9lives);
try {
}
catch (_9lives_1182|Other) {
}
function __construct(&$v1243) {
}
class __construct_1244 {
    private $__construct;
    private const __construct = null;
    private $x;
    private const x = null;
    public function __construct($v1246) {
        $v1247 = null;
        $v1248 = null;
    }
    public function __construct_1249($v1250) {
        $v1251 = null;
        $v1252 = null;
    }
    public function get___construct($v1254) {
        $v1255 = null;
        $v1256 = null;
    }
    public static function get___construct_1257($v1258) {
        $v1259 = null;
        $v1260 = null;
    }
    public function set___construct($v1262) {
        $v1263 = null;
        $v1264 = null;
    }
    public static function set___construct_1265($v1266) {
        $v1267 = null;
        $v1268 = null;
    }
    public function __construct_1269($v1270) {
        $v1271 = null;
        $v1272 = null;
    }
    public function __construct_1273($v1274) {
        $v1275 = null;
        $v1276 = null;
    }
}
$v1277 = __construct($v1);
$v1278 = __construct($v1);
$v1279 = __construct(__construct: $v1);
$v1280 = $v1?->__construct($v1);
$v1281 = __construct_1244::__construct($v1);
$v1282 = __construct_1244::__construct($v1);
$v1283 = (new __construct_1244($v1));
$v1284 = (new __construct_1244($v1));
$v1285 = __construct_1244::$__construct;
$v1286 = ($v1->__construct);
$v1287 = (__construct_1244::$__construct = $v1);
$v1288 = ($v1->__construct += $v1);
$v1289 = __construct_1244::$__construct;
$v1290 = $v1::$__construct;
$v1291 = (__construct_1244::$__construct = $v1);
$v1292 = ($v1::$__construct += $v1);
$v1293 = __construct_1244::__construct;
$v1294 = $v1::__construct;
$v1295 = $v1;
$v1296 = $v1;
$v1297 = ($GLOBALS['__construct'] ?? null);
$v1298 = __construct_1244::class;
$v1299 = (isset($this) ? $this : null);
$v1300 = ($__construct ?? null);
unset($v1->__construct);
try {
}
catch (__construct_1244|Other) {
}
function __get(&$v1305) {
}
class __get_1306 {
    private $__get;
    private const __get = null;
    private $x;
    private const x = null;
    public function __get($v1308) {
        $v1309 = null;
        $v1310 = null;
    }
    public static function __get_1311($v1312) {
        $v1313 = null;
        $v1314 = null;
    }
    public function get___get($v1316) {
        $v1317 = null;
        $v1318 = null;
    }
    public static function get___get_1319($v1320) {
        $v1321 = null;
        $v1322 = null;
    }
    public function set___get($v1324) {
        $v1325 = null;
        $v1326 = null;
    }
    public static function set___get_1327($v1328) {
        $v1329 = null;
        $v1330 = null;
    }
    public function __construct($v1332) {
        $v1333 = null;
        $v1334 = null;
    }
    public function __construct_1335($v1336) {
        $v1337 = null;
        $v1338 = null;
    }
}
$v1339 = __get($v1);
$v1340 = __get($v1);
$v1341 = __get(__get: $v1);
$v1342 = $v1?->__get($v1);
$v1343 = __get_1306::__get($v1);
$v1344 = __get_1306::__get($v1);
$v1345 = (new __get_1306($v1));
$v1346 = (new __get_1306($v1));
$v1347 = __get_1306::$__get;
$v1348 = ($v1->__get);
$v1349 = (__get_1306::$__get = $v1);
$v1350 = ($v1->__get += $v1);
$v1351 = __get_1306::$__get;
$v1352 = $v1::$__get;
$v1353 = (__get_1306::$__get = $v1);
$v1354 = ($v1::$__get += $v1);
$v1355 = __get_1306::__get;
$v1356 = $v1::__get;
$v1357 = $v1;
$v1358 = $v1;
$v1359 = ($GLOBALS['__get'] ?? null);
$v1360 = __get_1306::class;
$v1361 = (isset($this) ? $this : null);
$v1362 = ($__get ?? null);
unset($v1->__get);
try {
}
catch (__get_1306|Other) {
}
function __toString(&$v1367) {
}
class __toString_1368 {
    private $__toString;
    private const __toString = null;
    private $x;
    private const x = null;
    public function __toString_1369($v1370) {
        $v1371 = null;
        $v1372 = null;
    }
    public static function __toString_1373($v1374) {
        $v1375 = null;
        $v1376 = null;
    }
    public function get___toString($v1378) {
        $v1379 = null;
        $v1380 = null;
    }
    public static function get___toString_1381($v1382) {
        $v1383 = null;
        $v1384 = null;
    }
    public function set___toString($v1386) {
        $v1387 = null;
        $v1388 = null;
    }
    public static function set___toString_1389($v1390) {
        $v1391 = null;
        $v1392 = null;
    }
    public function __construct($v1394) {
        $v1395 = null;
        $v1396 = null;
    }
    public function __construct_1397($v1398) {
        $v1399 = null;
        $v1400 = null;
    }
}
$v1401 = __toString($v1);
$v1402 = __toString($v1);
$v1403 = __toString(__toString: $v1);
$v1404 = $v1?->__toString($v1);
$v1405 = __toString_1368::__toString($v1);
$v1406 = __toString_1368::__toString($v1);
$v1407 = (new __toString_1368($v1));
$v1408 = (new __toString_1368($v1));
$v1409 = __toString_1368::$__toString;
$v1410 = ($v1->__toString);
$v1411 = (__toString_1368::$__toString = $v1);
$v1412 = ($v1->__toString += $v1);
$v1413 = __toString_1368::$__toString;
$v1414 = $v1::$__toString;
$v1415 = (__toString_1368::$__toString = $v1);
$v1416 = ($v1::$__toString += $v1);
$v1417 = __toString_1368::__toString;
$v1418 = $v1::__toString;
$v1419 = $v1;
$v1420 = $v1;
$v1421 = ($GLOBALS['__toString'] ?? null);
$v1422 = __toString_1368::class;
$v1423 = (isset($this) ? $this : null);
$v1424 = ($__toString ?? null);
unset($v1->__toString);
try {
}
catch (__toString_1368|Other) {
}
function __callStatic(&$v1429) {
}
class __callStatic_1430 {
    private $__callStatic;
    private const __callStatic = null;
    private $x;
    private const x = null;
    public function __callStatic_1431($v1432) {
        $v1433 = null;
        $v1434 = null;
    }
    public static function __callStatic_1435($v1436) {
        $v1437 = null;
        $v1438 = null;
    }
    public function get___callStatic($v1440) {
        $v1441 = null;
        $v1442 = null;
    }
    public static function get___callStatic_1443($v1444) {
        $v1445 = null;
        $v1446 = null;
    }
    public function set___callStatic($v1448) {
        $v1449 = null;
        $v1450 = null;
    }
    public static function set___callStatic_1451($v1452) {
        $v1453 = null;
        $v1454 = null;
    }
    public function __construct($v1456) {
        $v1457 = null;
        $v1458 = null;
    }
    public function __construct_1459($v1460) {
        $v1461 = null;
        $v1462 = null;
    }
}
$v1463 = __callStatic($v1);
$v1464 = __callStatic($v1);
$v1465 = __callStatic(__callStatic: $v1);
$v1466 = $v1?->__callStatic($v1);
$v1467 = __callStatic_1430::__callStatic($v1);
$v1468 = __callStatic_1430::__callStatic($v1);
$v1469 = (new __callStatic_1430($v1));
$v1470 = (new __callStatic_1430($v1));
$v1471 = __callStatic_1430::$__callStatic;
$v1472 = ($v1->__callStatic);
$v1473 = (__callStatic_1430::$__callStatic = $v1);
$v1474 = ($v1->__callStatic += $v1);
$v1475 = __callStatic_1430::$__callStatic;
$v1476 = $v1::$__callStatic;
$v1477 = (__callStatic_1430::$__callStatic = $v1);
$v1478 = ($v1::$__callStatic += $v1);
$v1479 = __callStatic_1430::__callStatic;
$v1480 = $v1::__callStatic;
$v1481 = $v1;
$v1482 = $v1;
$v1483 = ($GLOBALS['__callStatic'] ?? null);
$v1484 = __callStatic_1430::class;
$v1485 = (isset($this) ? $this : null);
$v1486 = ($__callStatic ?? null);
unset($v1->__callStatic);
try {
}
catch (__callStatic_1430|Other) {
}
function strlen_1490(&$v1491) {
}
class strlen {
    private $strlen;
    private const strlen = null;
    private $x;
    private const x = null;
    public function strlen($v1494) {
        $v1495 = null;
        $v1496 = null;
    }
    public static function strlen_1497($v1498) {
        $v1499 = null;
        $v1500 = null;
    }
    public function get_strlen($v1502) {
        $v1503 = null;
        $v1504 = null;
    }
    public static function get_strlen_1505($v1506) {
        $v1507 = null;
        $v1508 = null;
    }
    public function set_strlen($v1510) {
        $v1511 = null;
        $v1512 = null;
    }
    public static function set_strlen_1513($v1514) {
        $v1515 = null;
        $v1516 = null;
    }
    public function __construct($v1518) {
        $v1519 = null;
        $v1520 = null;
    }
    public function __construct_1521($v1522) {
        $v1523 = null;
        $v1524 = null;
    }
}
$v1525 = strlen_1490($v1);
$v1526 = strlen_1490($v1);
$v1527 = strlen_1490(strlen: $v1);
$v1528 = $v1?->strlen($v1);
$v1529 = strlen::strlen($v1);
$v1530 = strlen::strlen($v1);
$v1531 = (new strlen($v1));
$v1532 = (new strlen($v1));
$v1533 = strlen::$strlen;
$v1534 = ($v1->strlen);
$v1535 = (strlen::$strlen = $v1);
$v1536 = ($v1->strlen += $v1);
$v1537 = strlen::$strlen;
$v1538 = $v1::$strlen;
$v1539 = (strlen::$strlen = $v1);
$v1540 = ($v1::$strlen += $v1);
$v1541 = strlen::strlen;
$v1542 = $v1::strlen;
$v1543 = $v1;
$v1544 = $v1;
$v1545 = ($GLOBALS['strlen'] ?? null);
$v1546 = strlen::class;
$v1547 = (isset($this) ? $this : null);
$v1548 = ($strlen ?? null);
unset($v1->strlen);
try {
}
catch (strlen|Other) {
}
function Exception(&$v1553) {
}
class Exception_1554 {
    private $Exception;
    private const Exception = null;
    private $x;
    private const x = null;
    public function Exception($v1556) {
        $v1557 = null;
        $v1558 = null;
    }
    public static function Exception_1559($v1560) {
        $v1561 = null;
        $v1562 = null;
    }
    public function get_Exception($v1564) {
        $v1565 = null;
        $v1566 = null;
    }
    public static function get_Exception_1567($v1568) {
        $v1569 = null;
        $v1570 = null;
    }
    public function set_Exception($v1572) {
        $v1573 = null;
        $v1574 = null;
    }
    public static function set_Exception_1575($v1576) {
        $v1577 = null;
        $v1578 = null;
    }
    public function __construct($v1580) {
        $v1581 = null;
        $v1582 = null;
    }
    public function __construct_1583($v1584) {
        $v1585 = null;
        $v1586 = null;
    }
}
$v1587 = Exception($v1);
$v1588 = Exception($v1);
$v1589 = Exception(Exception: $v1);
$v1590 = $v1?->Exception($v1);
$v1591 = Exception_1554::Exception($v1);
$v1592 = Exception_1554::Exception($v1);
$v1593 = (new Exception_1554($v1));
$v1594 = (new Exception_1554($v1));
$v1595 = Exception_1554::$Exception;
$v1596 = ($v1->Exception);
$v1597 = (Exception_1554::$Exception = $v1);
$v1598 = ($v1->Exception += $v1);
$v1599 = Exception_1554::$Exception;
$v1600 = $v1::$Exception;
$v1601 = (Exception_1554::$Exception = $v1);
$v1602 = ($v1::$Exception += $v1);
$v1603 = Exception_1554::Exception;
$v1604 = $v1::Exception;
$v1605 = $v1;
$v1606 = $v1;
$v1607 = ($GLOBALS['Exception'] ?? null);
$v1608 = Exception_1554::class;
$v1609 = (isset($this) ? $this : null);
$v1610 = ($Exception ?? null);
unset($v1->Exception);
try {
}
catch (Exception_1554|Other) {
}
function __halt_compiler_(&$v1615) {
}
class __halt_compiler__1616 {
    private $__halt_compiler_;
    private const __halt_compiler_ = null;
    private $x;
    private const x = null;
    public function __halt_compiler_($v1618) {
        $v1619 = null;
        $v1620 = null;
    }
    public static function __halt_compiler__1621($v1622) {
        $v1623 = null;
        $v1624 = null;
    }
    public function get___halt_compiler_($v1626) {
        $v1627 = null;
        $v1628 = null;
    }
    public static function get___halt_compiler__1629($v1630) {
        $v1631 = null;
        $v1632 = null;
    }
    public function set___halt_compiler_($v1634) {
        $v1635 = null;
        $v1636 = null;
    }
    public static function set___halt_compiler__1637($v1638) {
        $v1639 = null;
        $v1640 = null;
    }
    public function __construct($v1642) {
        $v1643 = null;
        $v1644 = null;
    }
    public function __construct_1645($v1646) {
        $v1647 = null;
        $v1648 = null;
    }
}
$v1649 = __halt_compiler_($v1);
$v1650 = __halt_compiler_($v1);
$v1651 = __halt_compiler_(__halt_compiler_: $v1);
$v1652 = $v1?->__halt_compiler_($v1);
$v1653 = __halt_compiler__1616::__halt_compiler_($v1);
$v1654 = __halt_compiler__1616::__halt_compiler_($v1);
$v1655 = (new __halt_compiler__1616($v1));
$v1656 = (new __halt_compiler__1616($v1));
$v1657 = __halt_compiler__1616::$__halt_compiler_;
$v1658 = ($v1->__halt_compiler_);
$v1659 = (__halt_compiler__1616::$__halt_compiler_ = $v1);
$v1660 = ($v1->__halt_compiler_ += $v1);
$v1661 = __halt_compiler__1616::$__halt_compiler_;
$v1662 = $v1::$__halt_compiler_;
$v1663 = (__halt_compiler__1616::$__halt_compiler_ = $v1);
$v1664 = ($v1::$__halt_compiler_ += $v1);
$v1665 = __halt_compiler__1616::__halt_compiler_;
$v1666 = $v1::__halt_compiler_;
$v1667 = $v1;
$v1668 = $v1;
$v1669 = ($GLOBALS['__halt_compiler'] ?? null);
$v1670 = __halt_compiler__1616::class;
$v1671 = (isset($this) ? $this : null);
$v1672 = ($__halt_compiler ?? null);
unset($v1->__halt_compiler_);
try {
}
catch (__halt_compiler__1616|Other) {
}
function a_x20b(&$v1677) {
}
class a_x20b_1678 {
    private $a_x20b;
    private const a_x20b = null;
    private $x;
    private const x = null;
    public function a_x20b($v1680) {
        $v1681 = null;
        $v1682 = null;
    }
    public static function a_x20b_1683($v1684) {
        $v1685 = null;
        $v1686 = null;
    }
    public function get_a_x20b($v1688) {
        $v1689 = null;
        $v1690 = null;
    }
    public static function get_a_x20b_1691($v1692) {
        $v1693 = null;
        $v1694 = null;
    }
    public function set_a_x20b($v1696) {
        $v1697 = null;
        $v1698 = null;
    }
    public static function set_a_x20b_1699($v1700) {
        $v1701 = null;
        $v1702 = null;
    }
    public function __construct($v1704) {
        $v1705 = null;
        $v1706 = null;
    }
    public function __construct_1707($v1708) {
        $v1709 = null;
        $v1710 = null;
    }
}
$v1711 = a_x20b($v1);
$v1712 = a_x20b($v1);
$v1713 = a_x20b(a_x20b: $v1);
$v1714 = $v1?->a_x20b($v1);
$v1715 = a_x20b_1678::a_x20b($v1);
$v1716 = a_x20b_1678::a_x20b($v1);
$v1717 = (new a_x20b_1678($v1));
$v1718 = (new a_x20b_1678($v1));
$v1719 = a_x20b_1678::$a_x20b;
$v1720 = ($v1->a_x20b);
$v1721 = (a_x20b_1678::$a_x20b = $v1);
$v1722 = ($v1->a_x20b += $v1);
$v1723 = a_x20b_1678::$a_x20b;
$v1724 = $v1::$a_x20b;
$v1725 = (a_x20b_1678::$a_x20b = $v1);
$v1726 = ($v1::$a_x20b += $v1);
$v1727 = a_x20b_1678::a_x20b;
$v1728 = $v1::a_x20b;
$v1729 = $v1;
$v1730 = $v1;
$v1731 = ($GLOBALS['a b'] ?? null);
$v1732 = a_x20b_1678::class;
$v1733 = (isset($this) ? $this : null);
$v1734 = (${'a b'} ?? null);
unset($v1->a_x20b);
try {
}
catch (a_x20b_1678|Other) {
}
function a_x27b(&$v1739) {
}
class a_x27b_1740 {
    private $a_x27b;
    private const a_x27b = null;
    private $x;
    private const x = null;
    public function a_x27b($v1742) {
        $v1743 = null;
        $v1744 = null;
    }
    public static function a_x27b_1745($v1746) {
        $v1747 = null;
        $v1748 = null;
    }
    public function get_a_x27b($v1750) {
        $v1751 = null;
        $v1752 = null;
    }
    public static function get_a_x27b_1753($v1754) {
        $v1755 = null;
        $v1756 = null;
    }
    public function set_a_x27b($v1758) {
        $v1759 = null;
        $v1760 = null;
    }
    public static function set_a_x27b_1761($v1762) {
        $v1763 = null;
        $v1764 = null;
    }
    public function __construct($v1766) {
        $v1767 = null;
        $v1768 = null;
    }
    public function __construct_1769($v1770) {
        $v1771 = null;
        $v1772 = null;
    }
}
$v1773 = a_x27b($v1);
$v1774 = a_x27b($v1);
$v1775 = a_x27b(a_x27b: $v1);
$v1776 = $v1?->a_x27b($v1);
$v1777 = a_x27b_1740::a_x27b($v1);
$v1778 = a_x27b_1740::a_x27b($v1);
$v1779 = (new a_x27b_1740($v1));
$v1780 = (new a_x27b_1740($v1));
$v1781 = a_x27b_1740::$a_x27b;
$v1782 = ($v1->a_x27b);
$v1783 = (a_x27b_1740::$a_x27b = $v1);
$v1784 = ($v1->a_x27b += $v1);
$v1785 = a_x27b_1740::$a_x27b;
$v1786 = $v1::$a_x27b;
$v1787 = (a_x27b_1740::$a_x27b = $v1);
$v1788 = ($v1::$a_x27b += $v1);
$v1789 = a_x27b_1740::a_x27b;
$v1790 = $v1::a_x27b;
$v1791 = $v1;
$v1792 = $v1;
$v1793 = ($GLOBALS['a\'b'] ?? null);
$v1794 = a_x27b_1740::class;
$v1795 = (isset($this) ? $this : null);
$v1796 = (${'a\'b'} ?? null);
unset($v1->a_x27b);
try {
}
catch (a_x27b_1740|Other) {
}
function isset_(&$v1801) {
}
class isset__1802 {
    private $isset;
    private const isset = null;
    private $x;
    private const x = null;
    public function isset($v1804) {
        $v1805 = null;
        $v1806 = null;
    }
    public static function isset_1807($v1808) {
        $v1809 = null;
        $v1810 = null;
    }
    public function get_isset($v1812) {
        $v1813 = null;
        $v1814 = null;
    }
    public static function get_isset_1815($v1816) {
        $v1817 = null;
        $v1818 = null;
    }
    public function set_isset($v1820) {
        $v1821 = null;
        $v1822 = null;
    }
    public static function set_isset_1823($v1824) {
        $v1825 = null;
        $v1826 = null;
    }
    public function __construct($v1828) {
        $v1829 = null;
        $v1830 = null;
    }
    public function __construct_1831($v1832) {
        $v1833 = null;
        $v1834 = null;
    }
}
$v1835 = isset_($v1);
$v1836 = isset_($v1);
$v1837 = isset_(isset: $v1);
$v1838 = $v1?->isset($v1);
$v1839 = isset__1802::isset($v1);
$v1840 = isset__1802::isset($v1);
$v1841 = (new isset__1802($v1));
$v1842 = (new isset__1802($v1));
$v1843 = isset__1802::$isset;
$v1844 = ($v1->isset);
$v1845 = (isset__1802::$isset = $v1);
$v1846 = ($v1->isset += $v1);
$v1847 = isset__1802::$isset;
$v1848 = $v1::$isset;
$v1849 = (isset__1802::$isset = $v1);
$v1850 = ($v1::$isset += $v1);
$v1851 = isset__1802::isset;
$v1852 = $v1::isset;
$v1853 = $v1;
$v1854 = $v1;
$v1855 = ($GLOBALS['isset'] ?? null);
$v1856 = isset__1802::class;
$v1857 = (isset($this) ? $this : null);
$v1858 = ($isset ?? null);
unset($v1->isset);
try {
}
catch (isset__1802|Other) {
}
function array_(&$v1863) {
}
class array__1864 {
    private $array;
    private const array = null;
    private $x;
    private const x = null;
    public function array($v1866) {
        $v1867 = null;
        $v1868 = null;
    }
    public static function array_1869($v1870) {
        $v1871 = null;
        $v1872 = null;
    }
    public function get_array($v1874) {
        $v1875 = null;
        $v1876 = null;
    }
    public static function get_array_1877($v1878) {
        $v1879 = null;
        $v1880 = null;
    }
    public function set_array($v1882) {
        $v1883 = null;
        $v1884 = null;
    }
    public static function set_array_1885($v1886) {
        $v1887 = null;
        $v1888 = null;
    }
    public function __construct($v1890) {
        $v1891 = null;
        $v1892 = null;
    }
    public function __construct_1893($v1894) {
        $v1895 = null;
        $v1896 = null;
    }
}
$v1897 = array_($v1);
$v1898 = array_($v1);
$v1899 = array_(array: $v1);
$v1900 = $v1?->array($v1);
$v1901 = array__1864::array($v1);
$v1902 = array__1864::array($v1);
$v1903 = (new array__1864($v1));
$v1904 = (new array__1864($v1));
$v1905 = array__1864::$array;
$v1906 = ($v1->array);
$v1907 = (array__1864::$array = $v1);
$v1908 = ($v1->array += $v1);
$v1909 = array__1864::$array;
$v1910 = $v1::$array;
$v1911 = (array__1864::$array = $v1);
$v1912 = ($v1::$array += $v1);
$v1913 = array__1864::array;
$v1914 = $v1::array;
$v1915 = $v1;
$v1916 = $v1;
$v1917 = ($GLOBALS['array'] ?? null);
$v1918 = array__1864::class;
$v1919 = (isset($this) ? $this : null);
$v1920 = ($array ?? null);
unset($v1->array);
try {
}
catch (array__1864|Other) {
}
function enum(&$v1925) {
}
class enum_ {
    private $enum;
    private const enum = null;
    private $x;
    private const x = null;
    public function enum($v1928) {
        $v1929 = null;
        $v1930 = null;
    }
    public static function enum_1931($v1932) {
        $v1933 = null;
        $v1934 = null;
    }
    public function get_enum($v1936) {
        $v1937 = null;
        $v1938 = null;
    }
    public static function get_enum_1939($v1940) {
        $v1941 = null;
        $v1942 = null;
    }
    public function set_enum($v1944) {
        $v1945 = null;
        $v1946 = null;
    }
    public static function set_enum_1947($v1948) {
        $v1949 = null;
        $v1950 = null;
    }
    public function __construct($v1952) {
        $v1953 = null;
        $v1954 = null;
    }
    public function __construct_1955($v1956) {
        $v1957 = null;
        $v1958 = null;
    }
}
$v1959 = enum($v1);
$v1960 = enum($v1);
$v1961 = enum(enum: $v1);
$v1962 = $v1?->enum($v1);
$v1963 = enum_::enum($v1);
$v1964 = enum_::enum($v1);
$v1965 = (new enum_($v1));
$v1966 = (new enum_($v1));
$v1967 = enum_::$enum;
$v1968 = ($v1->enum);
$v1969 = (enum_::$enum = $v1);
$v1970 = ($v1->enum += $v1);
$v1971 = enum_::$enum;
$v1972 = $v1::$enum;
$v1973 = (enum_::$enum = $v1);
$v1974 = ($v1::$enum += $v1);
$v1975 = enum_::enum;
$v1976 = $v1::enum;
$v1977 = $v1;
$v1978 = $v1;
$v1979 = ($GLOBALS['enum'] ?? null);
$v1980 = enum_::class;
$v1981 = (isset($this) ? $this : null);
$v1982 = ($enum ?? null);
unset($v1->enum);
try {
}
catch (enum_|Other) {
}
function readonly_(&$v1987) {
}
class readonly__1988 {
    private $readonly;
    private const readonly = null;
    private $x;
    private const x = null;
    public function readonly($v1990) {
        $v1991 = null;
        $v1992 = null;
    }
    public static function readonly_1993($v1994) {
        $v1995 = null;
        $v1996 = null;
    }
    public function get_readonly($v1998) {
        $v1999 = null;
        $v2000 = null;
    }
    public static function get_readonly_2001($v2002) {
        $v2003 = null;
        $v2004 = null;
    }
    public function set_readonly($v2006) {
        $v2007 = null;
        $v2008 = null;
    }
    public static function set_readonly_2009($v2010) {
        $v2011 = null;
        $v2012 = null;
    }
    public function __construct($v2014) {
        $v2015 = null;
        $v2016 = null;
    }
    public function __construct_2017($v2018) {
        $v2019 = null;
        $v2020 = null;
    }
}
$v2021 = readonly_($v1);
$v2022 = readonly_($v1);
$v2023 = readonly_(readonly: $v1);
$v2024 = $v1?->readonly($v1);
$v2025 = readonly__1988::readonly($v1);
$v2026 = readonly__1988::readonly($v1);
$v2027 = (new readonly__1988($v1));
$v2028 = (new readonly__1988($v1));
$v2029 = readonly__1988::$readonly;
$v2030 = ($v1->readonly);
$v2031 = (readonly__1988::$readonly = $v1);
$v2032 = ($v1->readonly += $v1);
$v2033 = readonly__1988::$readonly;
$v2034 = $v1::$readonly;
$v2035 = (readonly__1988::$readonly = $v1);
$v2036 = ($v1::$readonly += $v1);
$v2037 = readonly__1988::readonly;
$v2038 = $v1::readonly;
$v2039 = $v1;
$v2040 = $v1;
$v2041 = ($GLOBALS['readonly'] ?? null);
$v2042 = readonly__1988::class;
$v2043 = (isset($this) ? $this : null);
$v2044 = ($readonly ?? null);
unset($v1->readonly);
try {
}
catch (readonly__1988|Other) {
}
function match_(&$v2049) {
}
class match__2050 {
    private $match;
    private const match = null;
    private $x;
    private const x = null;
    public function match($v2052) {
        $v2053 = null;
        $v2054 = null;
    }
    public static function match_2055($v2056) {
        $v2057 = null;
        $v2058 = null;
    }
    public function get_match($v2060) {
        $v2061 = null;
        $v2062 = null;
    }
    public static function get_match_2063($v2064) {
        $v2065 = null;
        $v2066 = null;
    }
    public function set_match($v2068) {
        $v2069 = null;
        $v2070 = null;
    }
    public static function set_match_2071($v2072) {
        $v2073 = null;
        $v2074 = null;
    }
    public function __construct($v2076) {
        $v2077 = null;
        $v2078 = null;
    }
    public function __construct_2079($v2080) {
        $v2081 = null;
        $v2082 = null;
    }
}
$v2083 = match_($v1);
$v2084 = match_($v1);
$v2085 = match_(match: $v1);
$v2086 = $v1?->match($v1);
$v2087 = match__2050::match($v1);
$v2088 = match__2050::match($v1);
$v2089 = (new match__2050($v1));
$v2090 = (new match__2050($v1));
$v2091 = match__2050::$match;
$v2092 = ($v1->match);
$v2093 = (match__2050::$match = $v1);
$v2094 = ($v1->match += $v1);
$v2095 = match__2050::$match;
$v2096 = $v1::$match;
$v2097 = (match__2050::$match = $v1);
$v2098 = ($v1::$match += $v1);
$v2099 = match__2050::match;
$v2100 = $v1::match;
$v2101 = $v1;
$v2102 = $v1;
$v2103 = ($GLOBALS['match'] ?? null);
$v2104 = match__2050::class;
$v2105 = (isset($this) ? $this : null);
$v2106 = ($match ?? null);
unset($v1->match);
try {
}
catch (match__2050|Other) {
}
function __autoload_(&$v2111) {
}
class __autoload {
    private $__autoload;
    private const __autoload = null;
    private $x;
    private const x = null;
    public function __autoload($v2114) {
        $v2115 = null;
        $v2116 = null;
    }
    public static function __autoload_2117($v2118) {
        $v2119 = null;
        $v2120 = null;
    }
    public function get___autoload($v2122) {
        $v2123 = null;
        $v2124 = null;
    }
    public static function get___autoload_2125($v2126) {
        $v2127 = null;
        $v2128 = null;
    }
    public function set___autoload($v2130) {
        $v2131 = null;
        $v2132 = null;
    }
    public static function set___autoload_2133($v2134) {
        $v2135 = null;
        $v2136 = null;
    }
    public function __construct($v2138) {
        $v2139 = null;
        $v2140 = null;
    }
    public function __construct_2141($v2142) {
        $v2143 = null;
        $v2144 = null;
    }
}
$v2145 = __autoload_($v1);
$v2146 = __autoload_($v1);
$v2147 = __autoload_(__autoload: $v1);
$v2148 = $v1?->__autoload($v1);
$v2149 = __autoload::__autoload($v1);
$v2150 = __autoload::__autoload($v1);
$v2151 = (new __autoload($v1));
$v2152 = (new __autoload($v1));
$v2153 = __autoload::$__autoload;
$v2154 = ($v1->__autoload);
$v2155 = (__autoload::$__autoload = $v1);
$v2156 = ($v1->__autoload += $v1);
$v2157 = __autoload::$__autoload;
$v2158 = $v1::$__autoload;
$v2159 = (__autoload::$__autoload = $v1);
$v2160 = ($v1::$__autoload += $v1);
$v2161 = __autoload::__autoload;
$v2162 = $v1::__autoload;
$v2163 = $v1;
$v2164 = $v1;
$v2165 = ($GLOBALS['__autoload'] ?? null);
$v2166 = __autoload::class;
$v2167 = (isset($this) ? $this : null);
$v2168 = ($__autoload ?? null);
unset($v1->__autoload);
try {
}
catch (__autoload|Other) {
}
function __assert_2172(&$v2173) {
}
class __assert_2174 {
    private $__assert;
    private const __assert = null;
    private $x;
    private const x = null;
    public function __assert($v2176) {
        $v2177 = null;
        $v2178 = null;
    }
    public static function __assert_2179($v2180) {
        $v2181 = null;
        $v2182 = null;
    }
    public function get___assert($v2184) {
        $v2185 = null;
        $v2186 = null;
    }
    public static function get___assert_2187($v2188) {
        $v2189 = null;
        $v2190 = null;
    }
    public function set___assert($v2192) {
        $v2193 = null;
        $v2194 = null;
    }
    public static function set___assert_2195($v2196) {
        $v2197 = null;
        $v2198 = null;
    }
    public function __construct($v2200) {
        $v2201 = null;
        $v2202 = null;
    }
    public function __construct_2203($v2204) {
        $v2205 = null;
        $v2206 = null;
    }
}
$v2207 = __assert_2172($v1);
$v2208 = __assert_2172($v1);
$v2209 = __assert_2172(__assert: $v1);
$v2210 = $v1?->__assert($v1);
$v2211 = __assert_2174::__assert($v1);
$v2212 = __assert_2174::__assert($v1);
$v2213 = (new __assert_2174($v1));
$v2214 = (new __assert_2174($v1));
$v2215 = __assert_2174::$__assert;
$v2216 = ($v1->__assert);
$v2217 = (__assert_2174::$__assert = $v1);
$v2218 = ($v1->__assert += $v1);
$v2219 = __assert_2174::$__assert;
$v2220 = $v1::$__assert;
$v2221 = (__assert_2174::$__assert = $v1);
$v2222 = ($v1::$__assert += $v1);
$v2223 = __assert_2174::__assert;
$v2224 = $v1::__assert;
$v2225 = $v1;
$v2226 = $v1;
$v2227 = ($GLOBALS['__assert'] ?? null);
$v2228 = __assert_2174::class;
$v2229 = (isset($this) ? $this : null);
$v2230 = ($__assert ?? null);
unset($v1->__assert);
try {
}
catch (__assert_2174|Other) {
}
function __clone_2234(&$v2235) {
}
class __clone_2236 {
    private $__clone;
    private const __clone = null;
    private $x;
    private const x = null;
    public function __clone_2237($v2238) {
        $v2239 = null;
        $v2240 = null;
    }
    public static function __clone_2241($v2242) {
        $v2243 = null;
        $v2244 = null;
    }
    public function get___clone($v2246) {
        $v2247 = null;
        $v2248 = null;
    }
    public static function get___clone_2249($v2250) {
        $v2251 = null;
        $v2252 = null;
    }
    public function set___clone($v2254) {
        $v2255 = null;
        $v2256 = null;
    }
    public static function set___clone_2257($v2258) {
        $v2259 = null;
        $v2260 = null;
    }
    public function __construct($v2262) {
        $v2263 = null;
        $v2264 = null;
    }
    public function __construct_2265($v2266) {
        $v2267 = null;
        $v2268 = null;
    }
}
$v2269 = __clone_2234($v1);
$v2270 = __clone_2234($v1);
$v2271 = __clone_2234(__clone: $v1);
$v2272 = $v1?->__clone($v1);
$v2273 = __clone_2236::__clone($v1);
$v2274 = __clone_2236::__clone($v1);
$v2275 = (new __clone_2236($v1));
$v2276 = (new __clone_2236($v1));
$v2277 = __clone_2236::$__clone;
$v2278 = ($v1->__clone);
$v2279 = (__clone_2236::$__clone = $v1);
$v2280 = ($v1->__clone += $v1);
$v2281 = __clone_2236::$__clone;
$v2282 = $v1::$__clone;
$v2283 = (__clone_2236::$__clone = $v1);
$v2284 = ($v1::$__clone += $v1);
$v2285 = __clone_2236::__clone;
$v2286 = $v1::__clone;
$v2287 = $v1;
$v2288 = $v1;
$v2289 = ($GLOBALS['__clone'] ?? null);
$v2290 = __clone_2236::class;
$v2291 = (isset($this) ? $this : null);
$v2292 = ($__clone ?? null);
unset($v1->__clone);
try {
}
catch (__clone_2236|Other) {
}
function _x23private(&$v2297) {
}
class _x23private_2298 {
    private $_x23private;
    private const _x23private = null;
    private $x;
    private const x = null;
    public function _x23private($v2300) {
        $v2301 = null;
        $v2302 = null;
    }
    public static function _x23private_2303($v2304) {
        $v2305 = null;
        $v2306 = null;
    }
    public function get__x23private($v2308) {
        $v2309 = null;
        $v2310 = null;
    }
    public static function get__x23private_2311($v2312) {
        $v2313 = null;
        $v2314 = null;
    }
    public function set__x23private($v2316) {
        $v2317 = null;
        $v2318 = null;
    }
    public static function set__x23private_2319($v2320) {
        $v2321 = null;
        $v2322 = null;
    }
    public function __construct($v2324) {
        $v2325 = null;
        $v2326 = null;
    }
    public function __construct_2327($v2328) {
        $v2329 = null;
        $v2330 = null;
    }
}
$v2331 = _x23private($v1);
$v2332 = _x23private($v1);
$v2333 = _x23private(_x23private: $v1);
$v2334 = $v1?->_x23private($v1);
$v2335 = _x23private_2298::_x23private($v1);
$v2336 = _x23private_2298::_x23private($v1);
$v2337 = (new _x23private_2298($v1));
$v2338 = (new _x23private_2298($v1));
$v2339 = _x23private_2298::$_x23private;
$v2340 = ($v1->_x23private);
$v2341 = (_x23private_2298::$_x23private = $v1);
$v2342 = ($v1->_x23private += $v1);
$v2343 = _x23private_2298::$_x23private;
$v2344 = $v1::$_x23private;
$v2345 = (_x23private_2298::$_x23private = $v1);
$v2346 = ($v1::$_x23private += $v1);
$v2347 = _x23private_2298::_x23private;
$v2348 = $v1::_x23private;
$v2349 = $v1;
$v2350 = $v1;
$v2351 = ($GLOBALS['#private'] ?? null);
$v2352 = _x23private_2298::class;
$v2353 = (isset($this) ? $this : null);
$v2354 = (${'#private'} ?? null);
unset($v1->_x23private);
try {
}
catch (_x23private_2298|Other) {
}
function null(&$v2359) {
}
class null_ {
    private $null;
    private const null = null;
    private $x;
    private const x = null;
    public function null($v2362) {
        $v2363 = null;
        $v2364 = null;
    }
    public static function null_2365($v2366) {
        $v2367 = null;
        $v2368 = null;
    }
    public function get_null($v2370) {
        $v2371 = null;
        $v2372 = null;
    }
    public static function get_null_2373($v2374) {
        $v2375 = null;
        $v2376 = null;
    }
    public function set_null($v2378) {
        $v2379 = null;
        $v2380 = null;
    }
    public static function set_null_2381($v2382) {
        $v2383 = null;
        $v2384 = null;
    }
    public function __construct($v2386) {
        $v2387 = null;
        $v2388 = null;
    }
    public function __construct_2389($v2390) {
        $v2391 = null;
        $v2392 = null;
    }
}
$v2393 = null($v1);
$v2394 = null($v1);
$v2395 = null(null: $v1);
$v2396 = $v1?->null($v1);
$v2397 = null_::null($v1);
$v2398 = null_::null($v1);
$v2399 = (new null_($v1));
$v2400 = (new null_($v1));
$v2401 = null_::$null;
$v2402 = ($v1->null);
$v2403 = (null_::$null = $v1);
$v2404 = ($v1->null += $v1);
$v2405 = null_::$null;
$v2406 = $v1::$null;
$v2407 = (null_::$null = $v1);
$v2408 = ($v1::$null += $v1);
$v2409 = null_::null;
$v2410 = $v1::null;
$v2411 = $v1;
$v2412 = $v1;
$v2413 = ($GLOBALS['null'] ?? null);
$v2414 = null;
$v2415 = (isset($this) ? $this : null);
$v2416 = ($null ?? null);
unset($v1->null);
try {
}
catch (null_|Other) {
}
function true(&$v2421) {
}
class true_ {
    private $true;
    private const true = null;
    private $x;
    private const x = null;
    public function true($v2424) {
        $v2425 = null;
        $v2426 = null;
    }
    public static function true_2427($v2428) {
        $v2429 = null;
        $v2430 = null;
    }
    public function get_true($v2432) {
        $v2433 = null;
        $v2434 = null;
    }
    public static function get_true_2435($v2436) {
        $v2437 = null;
        $v2438 = null;
    }
    public function set_true($v2440) {
        $v2441 = null;
        $v2442 = null;
    }
    public static function set_true_2443($v2444) {
        $v2445 = null;
        $v2446 = null;
    }
    public function __construct($v2448) {
        $v2449 = null;
        $v2450 = null;
    }
    public function __construct_2451($v2452) {
        $v2453 = null;
        $v2454 = null;
    }
}
$v2455 = true($v1);
$v2456 = true($v1);
$v2457 = true(true: $v1);
$v2458 = $v1?->true($v1);
$v2459 = true_::true($v1);
$v2460 = true_::true($v1);
$v2461 = (new true_($v1));
$v2462 = (new true_($v1));
$v2463 = true_::$true;
$v2464 = ($v1->true);
$v2465 = (true_::$true = $v1);
$v2466 = ($v1->true += $v1);
$v2467 = true_::$true;
$v2468 = $v1::$true;
$v2469 = (true_::$true = $v1);
$v2470 = ($v1::$true += $v1);
$v2471 = true_::true;
$v2472 = $v1::true;
$v2473 = $v1;
$v2474 = $v1;
$v2475 = ($GLOBALS['true'] ?? null);
$v2476 = true;
$v2477 = (isset($this) ? $this : null);
$v2478 = ($true ?? null);
unset($v1->true);
try {
}
catch (true_|Other) {
}
