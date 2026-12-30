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
function each_with_index_p_2(&$v3 = null) {
}
#[\AllowDynamicProperties]
class each_with_index_p_4 {
    private $each_with_index_p;
    private const each_with_index_p = null;
    private $x;
    private const x = null;
    public function each_with_index_p($v6 = null) {
        $v7 = null;
        $v8 = __const('parent::each_with_index?');
    }
    public static function each_with_index_p_9($v10 = null) {
        $v11 = null;
        $v12 = __const('parent::each_with_index?');
    }
    public function get_each_with_index_p($v14 = null) {
        $v15 = null;
        $v16 = __const('parent::each_with_index?');
    }
    public static function get_each_with_index_p_17($v18 = null) {
        $v19 = null;
        $v20 = __const('parent::each_with_index?');
    }
    public function set_each_with_index_p($v22 = null) {
        $v23 = null;
        $v24 = __const('parent::each_with_index?');
    }
    public static function set_each_with_index_p_25($v26 = null) {
        $v27 = null;
        $v28 = __const('parent::each_with_index?');
    }
    public function __construct($v30 = null) {
        $v31 = null;
        $v32 = __const('parent::each_with_index?');
    }
    public function __construct_33($v34 = null) {
        $v35 = null;
        $v36 = __const('parent::each_with_index?');
    }
}
$v37 = each_with_index_p_2($v1);
$v38 = each_with_index_p_2($v1);
$v39 = each_with_index_p_2(each_with_index_p: $v1);
$v40 = __send($v1, 'each_with_index_p', $v1);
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
function push_bang_64(&$v65 = null) {
}
#[\AllowDynamicProperties]
class push_bang_66 {
    private $push_bang;
    private const push_bang = null;
    private $x;
    private const x = null;
    public function push_bang($v68 = null) {
        $v69 = null;
        $v70 = __const('parent::push!');
    }
    public static function push_bang_71($v72 = null) {
        $v73 = null;
        $v74 = __const('parent::push!');
    }
    public function get_push_bang($v76 = null) {
        $v77 = null;
        $v78 = __const('parent::push!');
    }
    public static function get_push_bang_79($v80 = null) {
        $v81 = null;
        $v82 = __const('parent::push!');
    }
    public function set_push_bang($v84 = null) {
        $v85 = null;
        $v86 = __const('parent::push!');
    }
    public static function set_push_bang_87($v88 = null) {
        $v89 = null;
        $v90 = __const('parent::push!');
    }
    public function __construct($v92 = null) {
        $v93 = null;
        $v94 = __const('parent::push!');
    }
    public function __construct_95($v96 = null) {
        $v97 = null;
        $v98 = __const('parent::push!');
    }
}
$v99 = push_bang_64($v1);
$v100 = push_bang_64($v1);
$v101 = push_bang_64(push_bang: $v1);
$v102 = __send($v1, 'push_bang', $v1);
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
function a_set_126(&$v127 = null) {
}
#[\AllowDynamicProperties]
class a_set_128 {
    private $a_set;
    private const a_set = null;
    private $x;
    private const x = null;
    public function a_set($v130 = null) {
        $v131 = null;
        $v132 = __const('parent::a=');
    }
    public static function a_set_133($v134 = null) {
        $v135 = null;
        $v136 = __const('parent::a=');
    }
    public function get_a_set($v138 = null) {
        $v139 = null;
        $v140 = __const('parent::a=');
    }
    public static function get_a_set_141($v142 = null) {
        $v143 = null;
        $v144 = __const('parent::a=');
    }
    public function set_a_set($v146 = null) {
        $v147 = null;
        $v148 = __const('parent::a=');
    }
    public static function set_a_set_149($v150 = null) {
        $v151 = null;
        $v152 = __const('parent::a=');
    }
    public function __construct($v154 = null) {
        $v155 = null;
        $v156 = __const('parent::a=');
    }
    public function __construct_157($v158 = null) {
        $v159 = null;
        $v160 = __const('parent::a=');
    }
}
$v161 = a_set_126($v1);
$v162 = a_set_126($v1);
$v163 = a_set_126(a_set: $v1);
$v164 = __send($v1, 'a_set', $v1);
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
function _x5b_x5d_188(&$v189 = null) {
}
#[\AllowDynamicProperties]
class _x5b_x5d_190 {
    private $_x5b_x5d;
    private const _x5b_x5d = null;
    private $x;
    private const x = null;
    public function _x5b_x5d($v192 = null) {
        $v193 = null;
        $v194 = __const('parent::[]');
    }
    public static function _x5b_x5d_195($v196 = null) {
        $v197 = null;
        $v198 = __const('parent::[]');
    }
    public function get__x5b_x5d($v200 = null) {
        $v201 = null;
        $v202 = __const('parent::[]');
    }
    public static function get__x5b_x5d_203($v204 = null) {
        $v205 = null;
        $v206 = __const('parent::[]');
    }
    public function set__x5b_x5d($v208 = null) {
        $v209 = null;
        $v210 = __const('parent::[]');
    }
    public static function set__x5b_x5d_211($v212 = null) {
        $v213 = null;
        $v214 = __const('parent::[]');
    }
    public function __construct($v216 = null) {
        $v217 = null;
        $v218 = __const('parent::[]');
    }
    public function __construct_219($v220 = null) {
        $v221 = null;
        $v222 = __const('parent::[]');
    }
}
$v223 = _x5b_x5d_188($v1);
$v224 = _x5b_x5d_188($v1);
$v225 = _x5b_x5d_188(_x5b_x5d: $v1);
$v226 = __send($v1, '_x5b_x5d', $v1);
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
function _x2b_250(&$v251 = null) {
}
#[\AllowDynamicProperties]
class _x2b_252 {
    private $_x2b;
    private const _x2b = null;
    private $x;
    private const x = null;
    public function _x2b($v254 = null) {
        $v255 = null;
        $v256 = __const('parent::+');
    }
    public static function _x2b_257($v258 = null) {
        $v259 = null;
        $v260 = __const('parent::+');
    }
    public function get__x2b($v262 = null) {
        $v263 = null;
        $v264 = __const('parent::+');
    }
    public static function get__x2b_265($v266 = null) {
        $v267 = null;
        $v268 = __const('parent::+');
    }
    public function set__x2b($v270 = null) {
        $v271 = null;
        $v272 = __const('parent::+');
    }
    public static function set__x2b_273($v274 = null) {
        $v275 = null;
        $v276 = __const('parent::+');
    }
    public function __construct($v278 = null) {
        $v279 = null;
        $v280 = __const('parent::+');
    }
    public function __construct_281($v282 = null) {
        $v283 = null;
        $v284 = __const('parent::+');
    }
}
$v285 = _x2b_250($v1);
$v286 = _x2b_250($v1);
$v287 = _x2b_250(_x2b: $v1);
$v288 = __send($v1, '_x2b', $v1);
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
function _Sjq_312(&$v313 = null) {
}
#[\AllowDynamicProperties]
class _Sjq_314 {
    private $_Sjq;
    private const _Sjq = null;
    private $x;
    private const x = null;
    public function _Sjq($v316 = null) {
        $v317 = null;
        $v318 = __const('parent::$jq');
    }
    public static function _Sjq_319($v320 = null) {
        $v321 = null;
        $v322 = __const('parent::$jq');
    }
    public function get__Sjq($v324 = null) {
        $v325 = null;
        $v326 = __const('parent::$jq');
    }
    public static function get__Sjq_327($v328 = null) {
        $v329 = null;
        $v330 = __const('parent::$jq');
    }
    public function set__Sjq($v332 = null) {
        $v333 = null;
        $v334 = __const('parent::$jq');
    }
    public static function set__Sjq_335($v336 = null) {
        $v337 = null;
        $v338 = __const('parent::$jq');
    }
    public function __construct($v340 = null) {
        $v341 = null;
        $v342 = __const('parent::$jq');
    }
    public function __construct_343($v344 = null) {
        $v345 = null;
        $v346 = __const('parent::$jq');
    }
}
$v347 = _Sjq_312($v1);
$v348 = _Sjq_312($v1);
$v349 = _Sjq_312(_Sjq: $v1);
$v350 = __send($v1, '_Sjq', $v1);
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
function class_374(&$v375 = null) {
}
#[\AllowDynamicProperties]
class class_376 {
    private $class;
    private const class_ = null;
    private $x;
    private const x = null;
    public function class($v378 = null) {
        $v379 = null;
        $v380 = __const('parent::class');
    }
    public static function class_381($v382 = null) {
        $v383 = null;
        $v384 = __const('parent::class');
    }
    public function get_class($v386 = null) {
        $v387 = null;
        $v388 = __const('parent::class');
    }
    public static function get_class_389($v390 = null) {
        $v391 = null;
        $v392 = __const('parent::class');
    }
    public function set_class($v394 = null) {
        $v395 = null;
        $v396 = __const('parent::class');
    }
    public static function set_class_397($v398 = null) {
        $v399 = null;
        $v400 = __const('parent::class');
    }
    public function __construct($v402 = null) {
        $v403 = null;
        $v404 = __const('parent::class');
    }
    public function __construct_405($v406 = null) {
        $v407 = null;
        $v408 = __const('parent::class');
    }
}
$v409 = class_374($v1);
$v410 = class_374($v1);
$v411 = class_374(class: $v1);
$v412 = __send($v1, 'class', $v1);
$v413 = class_376::class($v1);
$v414 = class_376::class($v1);
$v415 = (new class_376($v1));
$v416 = (new class_376($v1));
$v417 = class_376::$class;
$v418 = ($v1->class);
$v419 = (class_376::$class = $v1);
$v420 = ($v1->class += $v1);
$v421 = class_376::$class;
$v422 = $v1::$class;
$v423 = (class_376::$class = $v1);
$v424 = ($v1::$class += $v1);
$v425 = class_376::class;
$v426 = $v1::class;
$v427 = $v1;
$v428 = $v1;
$v429 = ($GLOBALS['class'] ?? null);
$v430 = class_376::class;
$v431 = (isset($this) ? $this : null);
$v432 = ($class ?? null);
unset($v1->class);
try {
}
catch (class_376|Other) {
}
function list_436(&$v437 = null) {
}
#[\AllowDynamicProperties]
class list_438 {
    private $list;
    private const list = null;
    private $x;
    private const x = null;
    public function list($v440 = null) {
        $v441 = null;
        $v442 = __const('parent::list');
    }
    public static function list_443($v444 = null) {
        $v445 = null;
        $v446 = __const('parent::list');
    }
    public function get_list($v448 = null) {
        $v449 = null;
        $v450 = __const('parent::list');
    }
    public static function get_list_451($v452 = null) {
        $v453 = null;
        $v454 = __const('parent::list');
    }
    public function set_list($v456 = null) {
        $v457 = null;
        $v458 = __const('parent::list');
    }
    public static function set_list_459($v460 = null) {
        $v461 = null;
        $v462 = __const('parent::list');
    }
    public function __construct($v464 = null) {
        $v465 = null;
        $v466 = __const('parent::list');
    }
    public function __construct_467($v468 = null) {
        $v469 = null;
        $v470 = __const('parent::list');
    }
}
$v471 = list_436($v1);
$v472 = list_436($v1);
$v473 = list_436(list: $v1);
$v474 = __send($v1, 'list', $v1);
$v475 = list_438::list($v1);
$v476 = list_438::list($v1);
$v477 = (new list_438($v1));
$v478 = (new list_438($v1));
$v479 = list_438::$list;
$v480 = ($v1->list);
$v481 = (list_438::$list = $v1);
$v482 = ($v1->list += $v1);
$v483 = list_438::$list;
$v484 = $v1::$list;
$v485 = (list_438::$list = $v1);
$v486 = ($v1::$list += $v1);
$v487 = list_438::list;
$v488 = $v1::list;
$v489 = $v1;
$v490 = $v1;
$v491 = ($GLOBALS['list'] ?? null);
$v492 = list_438::class;
$v493 = (isset($this) ? $this : null);
$v494 = ($list ?? null);
unset($v1->list);
try {
}
catch (list_438|Other) {
}
function print_498(&$v499 = null) {
}
#[\AllowDynamicProperties]
class print_500 {
    private $print;
    private const print = null;
    private $x;
    private const x = null;
    public function print($v502 = null) {
        $v503 = null;
        $v504 = __const('parent::print');
    }
    public static function print_505($v506 = null) {
        $v507 = null;
        $v508 = __const('parent::print');
    }
    public function get_print($v510 = null) {
        $v511 = null;
        $v512 = __const('parent::print');
    }
    public static function get_print_513($v514 = null) {
        $v515 = null;
        $v516 = __const('parent::print');
    }
    public function set_print($v518 = null) {
        $v519 = null;
        $v520 = __const('parent::print');
    }
    public static function set_print_521($v522 = null) {
        $v523 = null;
        $v524 = __const('parent::print');
    }
    public function __construct($v526 = null) {
        $v527 = null;
        $v528 = __const('parent::print');
    }
    public function __construct_529($v530 = null) {
        $v531 = null;
        $v532 = __const('parent::print');
    }
}
$v533 = print_498($v1);
$v534 = print_498($v1);
$v535 = print_498(print: $v1);
$v536 = __send($v1, 'print', $v1);
$v537 = print_500::print($v1);
$v538 = print_500::print($v1);
$v539 = (new print_500($v1));
$v540 = (new print_500($v1));
$v541 = print_500::$print;
$v542 = ($v1->print);
$v543 = (print_500::$print = $v1);
$v544 = ($v1->print += $v1);
$v545 = print_500::$print;
$v546 = $v1::$print;
$v547 = (print_500::$print = $v1);
$v548 = ($v1::$print += $v1);
$v549 = print_500::print;
$v550 = $v1::print;
$v551 = $v1;
$v552 = $v1;
$v553 = ($GLOBALS['print'] ?? null);
$v554 = print_500::class;
$v555 = (isset($this) ? $this : null);
$v556 = ($print ?? null);
unset($v1->print);
try {
}
catch (print_500|Other) {
}
function exit_560(&$v561 = null) {
}
#[\AllowDynamicProperties]
class exit_562 {
    private $exit;
    private const exit = null;
    private $x;
    private const x = null;
    public function exit($v564 = null) {
        $v565 = null;
        $v566 = __const('parent::exit');
    }
    public static function exit_567($v568 = null) {
        $v569 = null;
        $v570 = __const('parent::exit');
    }
    public function get_exit($v572 = null) {
        $v573 = null;
        $v574 = __const('parent::exit');
    }
    public static function get_exit_575($v576 = null) {
        $v577 = null;
        $v578 = __const('parent::exit');
    }
    public function set_exit($v580 = null) {
        $v581 = null;
        $v582 = __const('parent::exit');
    }
    public static function set_exit_583($v584 = null) {
        $v585 = null;
        $v586 = __const('parent::exit');
    }
    public function __construct($v588 = null) {
        $v589 = null;
        $v590 = __const('parent::exit');
    }
    public function __construct_591($v592 = null) {
        $v593 = null;
        $v594 = __const('parent::exit');
    }
}
$v595 = exit_560($v1);
$v596 = exit_560($v1);
$v597 = exit_560(exit: $v1);
$v598 = __send($v1, 'exit', $v1);
$v599 = exit_562::exit($v1);
$v600 = exit_562::exit($v1);
$v601 = (new exit_562($v1));
$v602 = (new exit_562($v1));
$v603 = exit_562::$exit;
$v604 = ($v1->exit);
$v605 = (exit_562::$exit = $v1);
$v606 = ($v1->exit += $v1);
$v607 = exit_562::$exit;
$v608 = $v1::$exit;
$v609 = (exit_562::$exit = $v1);
$v610 = ($v1::$exit += $v1);
$v611 = exit_562::exit;
$v612 = $v1::exit;
$v613 = $v1;
$v614 = $v1;
$v615 = ($GLOBALS['exit'] ?? null);
$v616 = exit_562::class;
$v617 = (isset($this) ? $this : null);
$v618 = ($exit ?? null);
unset($v1->exit);
try {
}
catch (exit_562|Other) {
}
function function_622(&$v623 = null) {
}
#[\AllowDynamicProperties]
class function_624 {
    private $function;
    private const function = null;
    private $x;
    private const x = null;
    public function function($v626 = null) {
        $v627 = null;
        $v628 = __const('parent::function');
    }
    public static function function_629($v630 = null) {
        $v631 = null;
        $v632 = __const('parent::function');
    }
    public function get_function($v634 = null) {
        $v635 = null;
        $v636 = __const('parent::function');
    }
    public static function get_function_637($v638 = null) {
        $v639 = null;
        $v640 = __const('parent::function');
    }
    public function set_function($v642 = null) {
        $v643 = null;
        $v644 = __const('parent::function');
    }
    public static function set_function_645($v646 = null) {
        $v647 = null;
        $v648 = __const('parent::function');
    }
    public function __construct($v650 = null) {
        $v651 = null;
        $v652 = __const('parent::function');
    }
    public function __construct_653($v654 = null) {
        $v655 = null;
        $v656 = __const('parent::function');
    }
}
$v657 = function_622($v1);
$v658 = function_622($v1);
$v659 = function_622(function: $v1);
$v660 = __send($v1, 'function', $v1);
$v661 = function_624::function($v1);
$v662 = function_624::function($v1);
$v663 = (new function_624($v1));
$v664 = (new function_624($v1));
$v665 = function_624::$function;
$v666 = ($v1->function);
$v667 = (function_624::$function = $v1);
$v668 = ($v1->function += $v1);
$v669 = function_624::$function;
$v670 = $v1::$function;
$v671 = (function_624::$function = $v1);
$v672 = ($v1::$function += $v1);
$v673 = function_624::function;
$v674 = $v1::function;
$v675 = $v1;
$v676 = $v1;
$v677 = ($GLOBALS['function'] ?? null);
$v678 = function_624::class;
$v679 = (isset($this) ? $this : null);
$v680 = ($function ?? null);
unset($v1->function);
try {
}
catch (function_624|Other) {
}
function self_684(&$v685 = null) {
}
#[\AllowDynamicProperties]
class self_686 {
    private $self;
    private const self = null;
    private $x;
    private const x = null;
    public function self($v688 = null) {
        $v689 = null;
        $v690 = __const('parent::self');
    }
    public static function self_691($v692 = null) {
        $v693 = null;
        $v694 = __const('parent::self');
    }
    public function get_self($v696 = null) {
        $v697 = null;
        $v698 = __const('parent::self');
    }
    public static function get_self_699($v700 = null) {
        $v701 = null;
        $v702 = __const('parent::self');
    }
    public function set_self($v704 = null) {
        $v705 = null;
        $v706 = __const('parent::self');
    }
    public static function set_self_707($v708 = null) {
        $v709 = null;
        $v710 = __const('parent::self');
    }
    public function __construct($v712 = null) {
        $v713 = null;
        $v714 = __const('parent::self');
    }
    public function __construct_715($v716 = null) {
        $v717 = null;
        $v718 = __const('parent::self');
    }
}
$v719 = self_684($v1);
$v720 = self_684($v1);
$v721 = self_684(self: $v1);
$v722 = __send($v1, 'self', $v1);
$v723 = self_::self($v1);
$v724 = self_686::self($v1);
$v725 = (new self_($v1));
$v726 = (new self_686($v1));
$v727 = self_686::$self;
$v728 = ($v1->self);
$v729 = (self_686::$self = $v1);
$v730 = ($v1->self += $v1);
$v731 = self_686::$self;
$v732 = $v1::$self;
$v733 = (self_686::$self = $v1);
$v734 = ($v1::$self += $v1);
$v735 = self_686::self;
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
function static_746(&$v747 = null) {
}
#[\AllowDynamicProperties]
class static_748 {
    private $static;
    private const static = null;
    private $x;
    private const x = null;
    public function static($v750 = null) {
        $v751 = null;
        $v752 = __const('parent::static');
    }
    public static function static_753($v754 = null) {
        $v755 = null;
        $v756 = __const('parent::static');
    }
    public function get_static($v758 = null) {
        $v759 = null;
        $v760 = __const('parent::static');
    }
    public static function get_static_761($v762 = null) {
        $v763 = null;
        $v764 = __const('parent::static');
    }
    public function set_static($v766 = null) {
        $v767 = null;
        $v768 = __const('parent::static');
    }
    public static function set_static_769($v770 = null) {
        $v771 = null;
        $v772 = __const('parent::static');
    }
    public function __construct($v774 = null) {
        $v775 = null;
        $v776 = __const('parent::static');
    }
    public function __construct_777($v778 = null) {
        $v779 = null;
        $v780 = __const('parent::static');
    }
}
$v781 = static_746($v1);
$v782 = static_746($v1);
$v783 = static_746(static: $v1);
$v784 = __send($v1, 'static', $v1);
$v785 = static_::static($v1);
$v786 = static_748::static($v1);
$v787 = (new static_($v1));
$v788 = (new static_748($v1));
$v789 = static_748::$static;
$v790 = ($v1->static);
$v791 = (static_748::$static = $v1);
$v792 = ($v1->static += $v1);
$v793 = static_748::$static;
$v794 = $v1::$static;
$v795 = (static_748::$static = $v1);
$v796 = ($v1::$static += $v1);
$v797 = static_748::static;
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
function parent_808(&$v809 = null) {
}
#[\AllowDynamicProperties]
class parent_810 {
    private $parent;
    private const parent = null;
    private $x;
    private const x = null;
    public function parent($v812 = null) {
        $v813 = null;
        $v814 = __const('parent::parent');
    }
    public static function parent_815($v816 = null) {
        $v817 = null;
        $v818 = __const('parent::parent');
    }
    public function get_parent($v820 = null) {
        $v821 = null;
        $v822 = __const('parent::parent');
    }
    public static function get_parent_823($v824 = null) {
        $v825 = null;
        $v826 = __const('parent::parent');
    }
    public function set_parent($v828 = null) {
        $v829 = null;
        $v830 = __const('parent::parent');
    }
    public static function set_parent_831($v832 = null) {
        $v833 = null;
        $v834 = __const('parent::parent');
    }
    public function __construct($v836 = null) {
        $v837 = null;
        $v838 = __const('parent::parent');
    }
    public function __construct_839($v840 = null) {
        $v841 = null;
        $v842 = __const('parent::parent');
    }
}
$v843 = parent_808($v1);
$v844 = parent_808($v1);
$v845 = parent_808(parent: $v1);
$v846 = __send($v1, 'parent', $v1);
$v847 = parent_::parent($v1);
$v848 = parent_810::parent($v1);
$v849 = (new parent_($v1));
$v850 = (new parent_810($v1));
$v851 = parent_810::$parent;
$v852 = ($v1->parent);
$v853 = (parent_810::$parent = $v1);
$v854 = ($v1->parent += $v1);
$v855 = parent_810::$parent;
$v856 = $v1::$parent;
$v857 = (parent_810::$parent = $v1);
$v858 = ($v1::$parent += $v1);
$v859 = parent_810::parent;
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
function int_870(&$v871 = null) {
}
#[\AllowDynamicProperties]
class int_872 {
    private $int;
    private const int = null;
    private $x;
    private const x = null;
    public function int($v874 = null) {
        $v875 = null;
        $v876 = __const('parent::int');
    }
    public static function int_877($v878 = null) {
        $v879 = null;
        $v880 = __const('parent::int');
    }
    public function get_int($v882 = null) {
        $v883 = null;
        $v884 = __const('parent::int');
    }
    public static function get_int_885($v886 = null) {
        $v887 = null;
        $v888 = __const('parent::int');
    }
    public function set_int($v890 = null) {
        $v891 = null;
        $v892 = __const('parent::int');
    }
    public static function set_int_893($v894 = null) {
        $v895 = null;
        $v896 = __const('parent::int');
    }
    public function __construct($v898 = null) {
        $v899 = null;
        $v900 = __const('parent::int');
    }
    public function __construct_901($v902 = null) {
        $v903 = null;
        $v904 = __const('parent::int');
    }
}
$v905 = int_870($v1);
$v906 = int_870($v1);
$v907 = int_870(int: $v1);
$v908 = __send($v1, 'int', $v1);
$v909 = int_872::int($v1);
$v910 = int_872::int($v1);
$v911 = (new int_872($v1));
$v912 = (new int_872($v1));
$v913 = int_872::$int;
$v914 = ($v1->int);
$v915 = (int_872::$int = $v1);
$v916 = ($v1->int += $v1);
$v917 = int_872::$int;
$v918 = $v1::$int;
$v919 = (int_872::$int = $v1);
$v920 = ($v1::$int += $v1);
$v921 = int_872::int;
$v922 = $v1::int;
$v923 = $v1;
$v924 = $v1;
$v925 = ($GLOBALS['int'] ?? null);
$v926 = int_872::class;
$v927 = (isset($this) ? $this : null);
$v928 = ($int ?? null);
unset($v1->int);
try {
}
catch (int_872|Other) {
}
function Foo_Bar_932(&$v933 = null) {
}
#[\AllowDynamicProperties]
class Foo_Bar_934 {
    private $Foo_Bar;
    private const Foo_Bar = null;
    private $x;
    private const x = null;
    public function Foo_Bar($v936 = null) {
        $v937 = null;
        $v938 = __const('parent::Foo\\Bar');
    }
    public static function Foo_Bar_939($v940 = null) {
        $v941 = null;
        $v942 = __const('parent::Foo\\Bar');
    }
    public function get_Foo_Bar($v944 = null) {
        $v945 = null;
        $v946 = __const('parent::Foo\\Bar');
    }
    public static function get_Foo_Bar_947($v948 = null) {
        $v949 = null;
        $v950 = __const('parent::Foo\\Bar');
    }
    public function set_Foo_Bar($v952 = null) {
        $v953 = null;
        $v954 = __const('parent::Foo\\Bar');
    }
    public static function set_Foo_Bar_955($v956 = null) {
        $v957 = null;
        $v958 = __const('parent::Foo\\Bar');
    }
    public function __construct($v960 = null) {
        $v961 = null;
        $v962 = __const('parent::Foo\\Bar');
    }
    public function __construct_963($v964 = null) {
        $v965 = null;
        $v966 = __const('parent::Foo\\Bar');
    }
}
$v967 = Foo_Bar_932($v1);
$v968 = Foo_Bar_932($v1);
$v969 = Foo_Bar_932(Foo_Bar: $v1);
$v970 = __send($v1, 'Foo_Bar', $v1);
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
function Foo_x3a_x3aBar_994(&$v995 = null) {
}
#[\AllowDynamicProperties]
class Foo_x3a_x3aBar_996 {
    private $Foo_x3a_x3aBar;
    private const Foo_x3a_x3aBar = null;
    private $x;
    private const x = null;
    public function Foo_x3a_x3aBar($v998 = null) {
        $v999 = null;
        $v1000 = __const('parent::Foo::Bar');
    }
    public static function Foo_x3a_x3aBar_1001($v1002 = null) {
        $v1003 = null;
        $v1004 = __const('parent::Foo::Bar');
    }
    public function get_Foo_x3a_x3aBar($v1006 = null) {
        $v1007 = null;
        $v1008 = __const('parent::Foo::Bar');
    }
    public static function get_Foo_x3a_x3aBar_1009($v1010 = null) {
        $v1011 = null;
        $v1012 = __const('parent::Foo::Bar');
    }
    public function set_Foo_x3a_x3aBar($v1014 = null) {
        $v1015 = null;
        $v1016 = __const('parent::Foo::Bar');
    }
    public static function set_Foo_x3a_x3aBar_1017($v1018 = null) {
        $v1019 = null;
        $v1020 = __const('parent::Foo::Bar');
    }
    public function __construct($v1022 = null) {
        $v1023 = null;
        $v1024 = __const('parent::Foo::Bar');
    }
    public function __construct_1025($v1026 = null) {
        $v1027 = null;
        $v1028 = __const('parent::Foo::Bar');
    }
}
$v1029 = Foo_x3a_x3aBar_994($v1);
$v1030 = Foo_x3a_x3aBar_994($v1);
$v1031 = Foo_x3a_x3aBar_994(Foo_x3a_x3aBar: $v1);
$v1032 = __send($v1, 'Foo_x3a_x3aBar', $v1);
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
function caf_xe9_1056(&$v1057 = null) {
}
#[\AllowDynamicProperties]
class caf_xe9_1058 {
    private $caf_xe9;
    private const caf_xe9 = null;
    private $x;
    private const x = null;
    public function caf_xe9($v1060 = null) {
        $v1061 = null;
        $v1062 = __const("parent::caf\xc3\xa9");
    }
    public static function caf_xe9_1063($v1064 = null) {
        $v1065 = null;
        $v1066 = __const("parent::caf\xc3\xa9");
    }
    public function get_caf_xe9($v1068 = null) {
        $v1069 = null;
        $v1070 = __const("parent::caf\xc3\xa9");
    }
    public static function get_caf_xe9_1071($v1072 = null) {
        $v1073 = null;
        $v1074 = __const("parent::caf\xc3\xa9");
    }
    public function set_caf_xe9($v1076 = null) {
        $v1077 = null;
        $v1078 = __const("parent::caf\xc3\xa9");
    }
    public static function set_caf_xe9_1079($v1080 = null) {
        $v1081 = null;
        $v1082 = __const("parent::caf\xc3\xa9");
    }
    public function __construct($v1084 = null) {
        $v1085 = null;
        $v1086 = __const("parent::caf\xc3\xa9");
    }
    public function __construct_1087($v1088 = null) {
        $v1089 = null;
        $v1090 = __const("parent::caf\xc3\xa9");
    }
}
$v1091 = caf_xe9_1056($v1);
$v1092 = caf_xe9_1056($v1);
$v1093 = caf_xe9_1056(caf_xe9: $v1);
$v1094 = __send($v1, 'caf_xe9', $v1);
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
function __1118(&$v1119 = null) {
}
#[\AllowDynamicProperties]
class __1120 {
    private $_;
    private const _ = null;
    private $x;
    private const x = null;
    public function _($v1122 = null) {
        $v1123 = null;
        $v1124 = __const('parent::');
    }
    public static function __1125($v1126 = null) {
        $v1127 = null;
        $v1128 = __const('parent::');
    }
    public function get__($v1130 = null) {
        $v1131 = null;
        $v1132 = __const('parent::');
    }
    public static function get___1133($v1134 = null) {
        $v1135 = null;
        $v1136 = __const('parent::');
    }
    public function set__($v1138 = null) {
        $v1139 = null;
        $v1140 = __const('parent::');
    }
    public static function set___1141($v1142 = null) {
        $v1143 = null;
        $v1144 = __const('parent::');
    }
    public function __construct($v1146 = null) {
        $v1147 = null;
        $v1148 = __const('parent::');
    }
    public function __construct_1149($v1150 = null) {
        $v1151 = null;
        $v1152 = __const('parent::');
    }
}
$v1153 = __1118($v1);
$v1154 = __1118($v1);
$v1155 = __1118(_: $v1);
$v1156 = __send($v1, '_', $v1);
$v1157 = __1120::_($v1);
$v1158 = __1120::_($v1);
$v1159 = (new __1120($v1));
$v1160 = (new __1120($v1));
$v1161 = __1120::$_;
$v1162 = ($v1->_);
$v1163 = (__1120::$_ = $v1);
$v1164 = ($v1->_ += $v1);
$v1165 = __1120::$_;
$v1166 = $v1::$_;
$v1167 = (__1120::$_ = $v1);
$v1168 = ($v1::$_ += $v1);
$v1169 = __1120::_;
$v1170 = $v1::_;
$v1171 = $v1;
$v1172 = $v1;
$v1173 = ($GLOBALS[''] ?? null);
$v1174 = __1120::class;
$v1175 = (isset($this) ? $this : null);
$v1176 = (${''} ?? null);
unset($v1->_);
try {
}
catch (__1120|Other) {
}
function _9lives_1180(&$v1181 = null) {
}
#[\AllowDynamicProperties]
class _9lives_1182 {
    private $_9lives;
    private const _9lives = null;
    private $x;
    private const x = null;
    public function _9lives($v1184 = null) {
        $v1185 = null;
        $v1186 = __const('parent::9lives');
    }
    public static function _9lives_1187($v1188 = null) {
        $v1189 = null;
        $v1190 = __const('parent::9lives');
    }
    public function get__9lives($v1192 = null) {
        $v1193 = null;
        $v1194 = __const('parent::9lives');
    }
    public static function get__9lives_1195($v1196 = null) {
        $v1197 = null;
        $v1198 = __const('parent::9lives');
    }
    public function set__9lives($v1200 = null) {
        $v1201 = null;
        $v1202 = __const('parent::9lives');
    }
    public static function set__9lives_1203($v1204 = null) {
        $v1205 = null;
        $v1206 = __const('parent::9lives');
    }
    public function __construct($v1208 = null) {
        $v1209 = null;
        $v1210 = __const('parent::9lives');
    }
    public function __construct_1211($v1212 = null) {
        $v1213 = null;
        $v1214 = __const('parent::9lives');
    }
}
$v1215 = _9lives_1180($v1);
$v1216 = _9lives_1180($v1);
$v1217 = _9lives_1180(_9lives: $v1);
$v1218 = __send($v1, '_9lives', $v1);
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
function __construct_1242(&$v1243 = null) {
}
#[\AllowDynamicProperties]
class __construct_1244 {
    private $__construct;
    private const __construct = null;
    private $x;
    private const x = null;
    public function __construct($v1246 = null) {
        $v1247 = null;
        $v1248 = __const('parent::__construct');
    }
    public function __construct_1249($v1250 = null) {
        $v1251 = null;
        $v1252 = __const('parent::__construct');
    }
    public function get___construct($v1254 = null) {
        $v1255 = null;
        $v1256 = __const('parent::__construct');
    }
    public static function get___construct_1257($v1258 = null) {
        $v1259 = null;
        $v1260 = __const('parent::__construct');
    }
    public function set___construct($v1262 = null) {
        $v1263 = null;
        $v1264 = __const('parent::__construct');
    }
    public static function set___construct_1265($v1266 = null) {
        $v1267 = null;
        $v1268 = __const('parent::__construct');
    }
    public function __construct_1269($v1270 = null) {
        $v1271 = null;
        $v1272 = __const('parent::__construct');
    }
    public function __construct_1273($v1274 = null) {
        $v1275 = null;
        $v1276 = __const('parent::__construct');
    }
}
$v1277 = __construct_1242($v1);
$v1278 = __construct_1242($v1);
$v1279 = __construct_1242(__construct: $v1);
$v1280 = __send($v1, '__construct', $v1);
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
function __get_1304(&$v1305 = null) {
}
#[\AllowDynamicProperties]
class __get_1306 {
    private $__get;
    private const __get = null;
    private $x;
    private const x = null;
    public function __get($v1308) {
        $v1309 = null;
        $v1310 = __const('parent::__get');
    }
    public static function __get_1311($v1312 = null) {
        $v1313 = null;
        $v1314 = __const('parent::__get');
    }
    public function get___get($v1316 = null) {
        $v1317 = null;
        $v1318 = __const('parent::__get');
    }
    public static function get___get_1319($v1320 = null) {
        $v1321 = null;
        $v1322 = __const('parent::__get');
    }
    public function set___get($v1324 = null) {
        $v1325 = null;
        $v1326 = __const('parent::__get');
    }
    public static function set___get_1327($v1328 = null) {
        $v1329 = null;
        $v1330 = __const('parent::__get');
    }
    public function __construct($v1332 = null) {
        $v1333 = null;
        $v1334 = __const('parent::__get');
    }
    public function __construct_1335($v1336 = null) {
        $v1337 = null;
        $v1338 = __const('parent::__get');
    }
}
$v1339 = __get_1304($v1);
$v1340 = __get_1304($v1);
$v1341 = __get_1304(__get: $v1);
$v1342 = __send($v1, '__get', $v1);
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
function __toString_1366(&$v1367 = null) {
}
#[\AllowDynamicProperties]
class __toString_1368 {
    private $__toString;
    private const __toString = null;
    private $x;
    private const x = null;
    public function __toString_1369($v1370 = null) {
        $v1371 = null;
        $v1372 = __const('parent::__toString');
    }
    public static function __toString_1373($v1374 = null) {
        $v1375 = null;
        $v1376 = __const('parent::__toString');
    }
    public function get___toString($v1378 = null) {
        $v1379 = null;
        $v1380 = __const('parent::__toString');
    }
    public static function get___toString_1381($v1382 = null) {
        $v1383 = null;
        $v1384 = __const('parent::__toString');
    }
    public function set___toString($v1386 = null) {
        $v1387 = null;
        $v1388 = __const('parent::__toString');
    }
    public static function set___toString_1389($v1390 = null) {
        $v1391 = null;
        $v1392 = __const('parent::__toString');
    }
    public function __construct($v1394 = null) {
        $v1395 = null;
        $v1396 = __const('parent::__toString');
    }
    public function __construct_1397($v1398 = null) {
        $v1399 = null;
        $v1400 = __const('parent::__toString');
    }
}
$v1401 = __toString_1366($v1);
$v1402 = __toString_1366($v1);
$v1403 = __toString_1366(__toString: $v1);
$v1404 = __send($v1, '__toString', $v1);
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
function __callStatic_1428(&$v1429 = null) {
}
#[\AllowDynamicProperties]
class __callStatic_1430 {
    private $__callStatic;
    private const __callStatic = null;
    private $x;
    private const x = null;
    public function __callStatic_1431($v1432 = null) {
        $v1433 = null;
        $v1434 = __const('parent::__callStatic');
    }
    public static function __callStatic_1435($v1436 = null) {
        $v1437 = null;
        $v1438 = __const('parent::__callStatic');
    }
    public function get___callStatic($v1440 = null) {
        $v1441 = null;
        $v1442 = __const('parent::__callStatic');
    }
    public static function get___callStatic_1443($v1444 = null) {
        $v1445 = null;
        $v1446 = __const('parent::__callStatic');
    }
    public function set___callStatic($v1448 = null) {
        $v1449 = null;
        $v1450 = __const('parent::__callStatic');
    }
    public static function set___callStatic_1451($v1452 = null) {
        $v1453 = null;
        $v1454 = __const('parent::__callStatic');
    }
    public function __construct($v1456 = null) {
        $v1457 = null;
        $v1458 = __const('parent::__callStatic');
    }
    public function __construct_1459($v1460 = null) {
        $v1461 = null;
        $v1462 = __const('parent::__callStatic');
    }
}
$v1463 = __callStatic_1428($v1);
$v1464 = __callStatic_1428($v1);
$v1465 = __callStatic_1428(__callStatic: $v1);
$v1466 = __send($v1, '__callStatic', $v1);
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
function strlen_1490(&$v1491 = null) {
}
#[\AllowDynamicProperties]
class strlen_1492 {
    private $strlen;
    private const strlen = null;
    private $x;
    private const x = null;
    public function strlen($v1494 = null) {
        $v1495 = null;
        $v1496 = __const('parent::strlen');
    }
    public static function strlen_1497($v1498 = null) {
        $v1499 = null;
        $v1500 = __const('parent::strlen');
    }
    public function get_strlen($v1502 = null) {
        $v1503 = null;
        $v1504 = __const('parent::strlen');
    }
    public static function get_strlen_1505($v1506 = null) {
        $v1507 = null;
        $v1508 = __const('parent::strlen');
    }
    public function set_strlen($v1510 = null) {
        $v1511 = null;
        $v1512 = __const('parent::strlen');
    }
    public static function set_strlen_1513($v1514 = null) {
        $v1515 = null;
        $v1516 = __const('parent::strlen');
    }
    public function __construct($v1518 = null) {
        $v1519 = null;
        $v1520 = __const('parent::strlen');
    }
    public function __construct_1521($v1522 = null) {
        $v1523 = null;
        $v1524 = __const('parent::strlen');
    }
}
$v1525 = strlen_1490($v1);
$v1526 = strlen_1490($v1);
$v1527 = strlen_1490(strlen: $v1);
$v1528 = __send($v1, 'strlen', $v1);
$v1529 = strlen_1492::strlen($v1);
$v1530 = strlen_1492::strlen($v1);
$v1531 = (new strlen_1492($v1));
$v1532 = (new strlen_1492($v1));
$v1533 = strlen_1492::$strlen;
$v1534 = ($v1->strlen);
$v1535 = (strlen_1492::$strlen = $v1);
$v1536 = ($v1->strlen += $v1);
$v1537 = strlen_1492::$strlen;
$v1538 = $v1::$strlen;
$v1539 = (strlen_1492::$strlen = $v1);
$v1540 = ($v1::$strlen += $v1);
$v1541 = strlen_1492::strlen;
$v1542 = $v1::strlen;
$v1543 = $v1;
$v1544 = $v1;
$v1545 = ($GLOBALS['strlen'] ?? null);
$v1546 = strlen_1492::class;
$v1547 = (isset($this) ? $this : null);
$v1548 = ($strlen ?? null);
unset($v1->strlen);
try {
}
catch (strlen_1492|Other) {
}
function Exception_1552(&$v1553 = null) {
}
#[\AllowDynamicProperties]
class Exception_1554 {
    private $Exception;
    private const Exception = null;
    private $x;
    private const x = null;
    public function Exception($v1556 = null) {
        $v1557 = null;
        $v1558 = __const('parent::Exception');
    }
    public static function Exception_1559($v1560 = null) {
        $v1561 = null;
        $v1562 = __const('parent::Exception');
    }
    public function get_Exception($v1564 = null) {
        $v1565 = null;
        $v1566 = __const('parent::Exception');
    }
    public static function get_Exception_1567($v1568 = null) {
        $v1569 = null;
        $v1570 = __const('parent::Exception');
    }
    public function set_Exception($v1572 = null) {
        $v1573 = null;
        $v1574 = __const('parent::Exception');
    }
    public static function set_Exception_1575($v1576 = null) {
        $v1577 = null;
        $v1578 = __const('parent::Exception');
    }
    public function __construct($v1580 = null) {
        $v1581 = null;
        $v1582 = __const('parent::Exception');
    }
    public function __construct_1583($v1584 = null) {
        $v1585 = null;
        $v1586 = __const('parent::Exception');
    }
}
$v1587 = Exception_1552($v1);
$v1588 = Exception_1552($v1);
$v1589 = Exception_1552(Exception: $v1);
$v1590 = __send($v1, 'Exception', $v1);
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
function __halt_compiler_1614(&$v1615 = null) {
}
#[\AllowDynamicProperties]
class __halt_compiler_1616 {
    private $__halt_compiler_;
    private const __halt_compiler_ = null;
    private $x;
    private const x = null;
    public function __halt_compiler_($v1618 = null) {
        $v1619 = null;
        $v1620 = __const('parent::__halt_compiler');
    }
    public static function __halt_compiler__1621($v1622 = null) {
        $v1623 = null;
        $v1624 = __const('parent::__halt_compiler');
    }
    public function get___halt_compiler_($v1626 = null) {
        $v1627 = null;
        $v1628 = __const('parent::__halt_compiler');
    }
    public static function get___halt_compiler__1629($v1630 = null) {
        $v1631 = null;
        $v1632 = __const('parent::__halt_compiler');
    }
    public function set___halt_compiler_($v1634 = null) {
        $v1635 = null;
        $v1636 = __const('parent::__halt_compiler');
    }
    public static function set___halt_compiler__1637($v1638 = null) {
        $v1639 = null;
        $v1640 = __const('parent::__halt_compiler');
    }
    public function __construct($v1642 = null) {
        $v1643 = null;
        $v1644 = __const('parent::__halt_compiler');
    }
    public function __construct_1645($v1646 = null) {
        $v1647 = null;
        $v1648 = __const('parent::__halt_compiler');
    }
}
$v1649 = __halt_compiler_1614($v1);
$v1650 = __halt_compiler_1614($v1);
$v1651 = __halt_compiler_1614(__halt_compiler_: $v1);
$v1652 = __send($v1, '__halt_compiler_', $v1);
$v1653 = __halt_compiler_1616::__halt_compiler_($v1);
$v1654 = __halt_compiler_1616::__halt_compiler_($v1);
$v1655 = (new __halt_compiler_1616($v1));
$v1656 = (new __halt_compiler_1616($v1));
$v1657 = __halt_compiler_1616::$__halt_compiler_;
$v1658 = ($v1->__halt_compiler_);
$v1659 = (__halt_compiler_1616::$__halt_compiler_ = $v1);
$v1660 = ($v1->__halt_compiler_ += $v1);
$v1661 = __halt_compiler_1616::$__halt_compiler_;
$v1662 = $v1::$__halt_compiler_;
$v1663 = (__halt_compiler_1616::$__halt_compiler_ = $v1);
$v1664 = ($v1::$__halt_compiler_ += $v1);
$v1665 = __halt_compiler_1616::__halt_compiler_;
$v1666 = $v1::__halt_compiler_;
$v1667 = $v1;
$v1668 = $v1;
$v1669 = ($GLOBALS['__halt_compiler'] ?? null);
$v1670 = __halt_compiler_1616::class;
$v1671 = (isset($this) ? $this : null);
$v1672 = ($__halt_compiler ?? null);
unset($v1->__halt_compiler_);
try {
}
catch (__halt_compiler_1616|Other) {
}
function a_x20b_1676(&$v1677 = null) {
}
#[\AllowDynamicProperties]
class a_x20b_1678 {
    private $a_x20b;
    private const a_x20b = null;
    private $x;
    private const x = null;
    public function a_x20b($v1680 = null) {
        $v1681 = null;
        $v1682 = __const('parent::a b');
    }
    public static function a_x20b_1683($v1684 = null) {
        $v1685 = null;
        $v1686 = __const('parent::a b');
    }
    public function get_a_x20b($v1688 = null) {
        $v1689 = null;
        $v1690 = __const('parent::a b');
    }
    public static function get_a_x20b_1691($v1692 = null) {
        $v1693 = null;
        $v1694 = __const('parent::a b');
    }
    public function set_a_x20b($v1696 = null) {
        $v1697 = null;
        $v1698 = __const('parent::a b');
    }
    public static function set_a_x20b_1699($v1700 = null) {
        $v1701 = null;
        $v1702 = __const('parent::a b');
    }
    public function __construct($v1704 = null) {
        $v1705 = null;
        $v1706 = __const('parent::a b');
    }
    public function __construct_1707($v1708 = null) {
        $v1709 = null;
        $v1710 = __const('parent::a b');
    }
}
$v1711 = a_x20b_1676($v1);
$v1712 = a_x20b_1676($v1);
$v1713 = a_x20b_1676(a_x20b: $v1);
$v1714 = __send($v1, 'a_x20b', $v1);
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
function a_x27b_1738(&$v1739 = null) {
}
#[\AllowDynamicProperties]
class a_x27b_1740 {
    private $a_x27b;
    private const a_x27b = null;
    private $x;
    private const x = null;
    public function a_x27b($v1742 = null) {
        $v1743 = null;
        $v1744 = __const('parent::a\'b');
    }
    public static function a_x27b_1745($v1746 = null) {
        $v1747 = null;
        $v1748 = __const('parent::a\'b');
    }
    public function get_a_x27b($v1750 = null) {
        $v1751 = null;
        $v1752 = __const('parent::a\'b');
    }
    public static function get_a_x27b_1753($v1754 = null) {
        $v1755 = null;
        $v1756 = __const('parent::a\'b');
    }
    public function set_a_x27b($v1758 = null) {
        $v1759 = null;
        $v1760 = __const('parent::a\'b');
    }
    public static function set_a_x27b_1761($v1762 = null) {
        $v1763 = null;
        $v1764 = __const('parent::a\'b');
    }
    public function __construct($v1766 = null) {
        $v1767 = null;
        $v1768 = __const('parent::a\'b');
    }
    public function __construct_1769($v1770 = null) {
        $v1771 = null;
        $v1772 = __const('parent::a\'b');
    }
}
$v1773 = a_x27b_1738($v1);
$v1774 = a_x27b_1738($v1);
$v1775 = a_x27b_1738(a_x27b: $v1);
$v1776 = __send($v1, 'a_x27b', $v1);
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
function isset_1800(&$v1801 = null) {
}
#[\AllowDynamicProperties]
class isset_1802 {
    private $isset;
    private const isset = null;
    private $x;
    private const x = null;
    public function isset($v1804 = null) {
        $v1805 = null;
        $v1806 = __const('parent::isset');
    }
    public static function isset_1807($v1808 = null) {
        $v1809 = null;
        $v1810 = __const('parent::isset');
    }
    public function get_isset($v1812 = null) {
        $v1813 = null;
        $v1814 = __const('parent::isset');
    }
    public static function get_isset_1815($v1816 = null) {
        $v1817 = null;
        $v1818 = __const('parent::isset');
    }
    public function set_isset($v1820 = null) {
        $v1821 = null;
        $v1822 = __const('parent::isset');
    }
    public static function set_isset_1823($v1824 = null) {
        $v1825 = null;
        $v1826 = __const('parent::isset');
    }
    public function __construct($v1828 = null) {
        $v1829 = null;
        $v1830 = __const('parent::isset');
    }
    public function __construct_1831($v1832 = null) {
        $v1833 = null;
        $v1834 = __const('parent::isset');
    }
}
$v1835 = isset_1800($v1);
$v1836 = isset_1800($v1);
$v1837 = isset_1800(isset: $v1);
$v1838 = __send($v1, 'isset', $v1);
$v1839 = isset_1802::isset($v1);
$v1840 = isset_1802::isset($v1);
$v1841 = (new isset_1802($v1));
$v1842 = (new isset_1802($v1));
$v1843 = isset_1802::$isset;
$v1844 = ($v1->isset);
$v1845 = (isset_1802::$isset = $v1);
$v1846 = ($v1->isset += $v1);
$v1847 = isset_1802::$isset;
$v1848 = $v1::$isset;
$v1849 = (isset_1802::$isset = $v1);
$v1850 = ($v1::$isset += $v1);
$v1851 = isset_1802::isset;
$v1852 = $v1::isset;
$v1853 = $v1;
$v1854 = $v1;
$v1855 = ($GLOBALS['isset'] ?? null);
$v1856 = isset_1802::class;
$v1857 = (isset($this) ? $this : null);
$v1858 = ($isset ?? null);
unset($v1->isset);
try {
}
catch (isset_1802|Other) {
}
function array_1862(&$v1863 = null) {
}
#[\AllowDynamicProperties]
class array_1864 {
    private $array;
    private const array = null;
    private $x;
    private const x = null;
    public function array($v1866 = null) {
        $v1867 = null;
        $v1868 = __const('parent::array');
    }
    public static function array_1869($v1870 = null) {
        $v1871 = null;
        $v1872 = __const('parent::array');
    }
    public function get_array($v1874 = null) {
        $v1875 = null;
        $v1876 = __const('parent::array');
    }
    public static function get_array_1877($v1878 = null) {
        $v1879 = null;
        $v1880 = __const('parent::array');
    }
    public function set_array($v1882 = null) {
        $v1883 = null;
        $v1884 = __const('parent::array');
    }
    public static function set_array_1885($v1886 = null) {
        $v1887 = null;
        $v1888 = __const('parent::array');
    }
    public function __construct($v1890 = null) {
        $v1891 = null;
        $v1892 = __const('parent::array');
    }
    public function __construct_1893($v1894 = null) {
        $v1895 = null;
        $v1896 = __const('parent::array');
    }
}
$v1897 = array_1862($v1);
$v1898 = array_1862($v1);
$v1899 = array_1862(array: $v1);
$v1900 = __send($v1, 'array', $v1);
$v1901 = array_1864::array($v1);
$v1902 = array_1864::array($v1);
$v1903 = (new array_1864($v1));
$v1904 = (new array_1864($v1));
$v1905 = array_1864::$array;
$v1906 = ($v1->array);
$v1907 = (array_1864::$array = $v1);
$v1908 = ($v1->array += $v1);
$v1909 = array_1864::$array;
$v1910 = $v1::$array;
$v1911 = (array_1864::$array = $v1);
$v1912 = ($v1::$array += $v1);
$v1913 = array_1864::array;
$v1914 = $v1::array;
$v1915 = $v1;
$v1916 = $v1;
$v1917 = ($GLOBALS['array'] ?? null);
$v1918 = array_1864::class;
$v1919 = (isset($this) ? $this : null);
$v1920 = ($array ?? null);
unset($v1->array);
try {
}
catch (array_1864|Other) {
}
function enum_1924(&$v1925 = null) {
}
#[\AllowDynamicProperties]
class enum_1926 {
    private $enum;
    private const enum = null;
    private $x;
    private const x = null;
    public function enum($v1928 = null) {
        $v1929 = null;
        $v1930 = __const('parent::enum');
    }
    public static function enum_1931($v1932 = null) {
        $v1933 = null;
        $v1934 = __const('parent::enum');
    }
    public function get_enum($v1936 = null) {
        $v1937 = null;
        $v1938 = __const('parent::enum');
    }
    public static function get_enum_1939($v1940 = null) {
        $v1941 = null;
        $v1942 = __const('parent::enum');
    }
    public function set_enum($v1944 = null) {
        $v1945 = null;
        $v1946 = __const('parent::enum');
    }
    public static function set_enum_1947($v1948 = null) {
        $v1949 = null;
        $v1950 = __const('parent::enum');
    }
    public function __construct($v1952 = null) {
        $v1953 = null;
        $v1954 = __const('parent::enum');
    }
    public function __construct_1955($v1956 = null) {
        $v1957 = null;
        $v1958 = __const('parent::enum');
    }
}
$v1959 = enum_1924($v1);
$v1960 = enum_1924($v1);
$v1961 = enum_1924(enum: $v1);
$v1962 = __send($v1, 'enum', $v1);
$v1963 = enum_1926::enum($v1);
$v1964 = enum_1926::enum($v1);
$v1965 = (new enum_1926($v1));
$v1966 = (new enum_1926($v1));
$v1967 = enum_1926::$enum;
$v1968 = ($v1->enum);
$v1969 = (enum_1926::$enum = $v1);
$v1970 = ($v1->enum += $v1);
$v1971 = enum_1926::$enum;
$v1972 = $v1::$enum;
$v1973 = (enum_1926::$enum = $v1);
$v1974 = ($v1::$enum += $v1);
$v1975 = enum_1926::enum;
$v1976 = $v1::enum;
$v1977 = $v1;
$v1978 = $v1;
$v1979 = ($GLOBALS['enum'] ?? null);
$v1980 = enum_1926::class;
$v1981 = (isset($this) ? $this : null);
$v1982 = ($enum ?? null);
unset($v1->enum);
try {
}
catch (enum_1926|Other) {
}
function readonly_1986(&$v1987 = null) {
}
#[\AllowDynamicProperties]
class readonly_1988 {
    private $readonly;
    private const readonly = null;
    private $x;
    private const x = null;
    public function readonly($v1990 = null) {
        $v1991 = null;
        $v1992 = __const('parent::readonly');
    }
    public static function readonly_1993($v1994 = null) {
        $v1995 = null;
        $v1996 = __const('parent::readonly');
    }
    public function get_readonly($v1998 = null) {
        $v1999 = null;
        $v2000 = __const('parent::readonly');
    }
    public static function get_readonly_2001($v2002 = null) {
        $v2003 = null;
        $v2004 = __const('parent::readonly');
    }
    public function set_readonly($v2006 = null) {
        $v2007 = null;
        $v2008 = __const('parent::readonly');
    }
    public static function set_readonly_2009($v2010 = null) {
        $v2011 = null;
        $v2012 = __const('parent::readonly');
    }
    public function __construct($v2014 = null) {
        $v2015 = null;
        $v2016 = __const('parent::readonly');
    }
    public function __construct_2017($v2018 = null) {
        $v2019 = null;
        $v2020 = __const('parent::readonly');
    }
}
$v2021 = readonly_1986($v1);
$v2022 = readonly_1986($v1);
$v2023 = readonly_1986(readonly: $v1);
$v2024 = __send($v1, 'readonly', $v1);
$v2025 = readonly_1988::readonly($v1);
$v2026 = readonly_1988::readonly($v1);
$v2027 = (new readonly_1988($v1));
$v2028 = (new readonly_1988($v1));
$v2029 = readonly_1988::$readonly;
$v2030 = ($v1->readonly);
$v2031 = (readonly_1988::$readonly = $v1);
$v2032 = ($v1->readonly += $v1);
$v2033 = readonly_1988::$readonly;
$v2034 = $v1::$readonly;
$v2035 = (readonly_1988::$readonly = $v1);
$v2036 = ($v1::$readonly += $v1);
$v2037 = readonly_1988::readonly;
$v2038 = $v1::readonly;
$v2039 = $v1;
$v2040 = $v1;
$v2041 = ($GLOBALS['readonly'] ?? null);
$v2042 = readonly_1988::class;
$v2043 = (isset($this) ? $this : null);
$v2044 = ($readonly ?? null);
unset($v1->readonly);
try {
}
catch (readonly_1988|Other) {
}
function match_2048(&$v2049 = null) {
}
#[\AllowDynamicProperties]
class match_2050 {
    private $match;
    private const match = null;
    private $x;
    private const x = null;
    public function match($v2052 = null) {
        $v2053 = null;
        $v2054 = __const('parent::match');
    }
    public static function match_2055($v2056 = null) {
        $v2057 = null;
        $v2058 = __const('parent::match');
    }
    public function get_match($v2060 = null) {
        $v2061 = null;
        $v2062 = __const('parent::match');
    }
    public static function get_match_2063($v2064 = null) {
        $v2065 = null;
        $v2066 = __const('parent::match');
    }
    public function set_match($v2068 = null) {
        $v2069 = null;
        $v2070 = __const('parent::match');
    }
    public static function set_match_2071($v2072 = null) {
        $v2073 = null;
        $v2074 = __const('parent::match');
    }
    public function __construct($v2076 = null) {
        $v2077 = null;
        $v2078 = __const('parent::match');
    }
    public function __construct_2079($v2080 = null) {
        $v2081 = null;
        $v2082 = __const('parent::match');
    }
}
$v2083 = match_2048($v1);
$v2084 = match_2048($v1);
$v2085 = match_2048(match: $v1);
$v2086 = __send($v1, 'match', $v1);
$v2087 = match_2050::match($v1);
$v2088 = match_2050::match($v1);
$v2089 = (new match_2050($v1));
$v2090 = (new match_2050($v1));
$v2091 = match_2050::$match;
$v2092 = ($v1->match);
$v2093 = (match_2050::$match = $v1);
$v2094 = ($v1->match += $v1);
$v2095 = match_2050::$match;
$v2096 = $v1::$match;
$v2097 = (match_2050::$match = $v1);
$v2098 = ($v1::$match += $v1);
$v2099 = match_2050::match;
$v2100 = $v1::match;
$v2101 = $v1;
$v2102 = $v1;
$v2103 = ($GLOBALS['match'] ?? null);
$v2104 = match_2050::class;
$v2105 = (isset($this) ? $this : null);
$v2106 = ($match ?? null);
unset($v1->match);
try {
}
catch (match_2050|Other) {
}
function __autoload_2110(&$v2111 = null) {
}
#[\AllowDynamicProperties]
class __autoload_2112 {
    private $__autoload;
    private const __autoload = null;
    private $x;
    private const x = null;
    public function __autoload($v2114 = null) {
        $v2115 = null;
        $v2116 = __const('parent::__autoload');
    }
    public static function __autoload_2117($v2118 = null) {
        $v2119 = null;
        $v2120 = __const('parent::__autoload');
    }
    public function get___autoload($v2122 = null) {
        $v2123 = null;
        $v2124 = __const('parent::__autoload');
    }
    public static function get___autoload_2125($v2126 = null) {
        $v2127 = null;
        $v2128 = __const('parent::__autoload');
    }
    public function set___autoload($v2130 = null) {
        $v2131 = null;
        $v2132 = __const('parent::__autoload');
    }
    public static function set___autoload_2133($v2134 = null) {
        $v2135 = null;
        $v2136 = __const('parent::__autoload');
    }
    public function __construct($v2138 = null) {
        $v2139 = null;
        $v2140 = __const('parent::__autoload');
    }
    public function __construct_2141($v2142 = null) {
        $v2143 = null;
        $v2144 = __const('parent::__autoload');
    }
}
$v2145 = __autoload_2110($v1);
$v2146 = __autoload_2110($v1);
$v2147 = __autoload_2110(__autoload: $v1);
$v2148 = __send($v1, '__autoload', $v1);
$v2149 = __autoload_2112::__autoload($v1);
$v2150 = __autoload_2112::__autoload($v1);
$v2151 = (new __autoload_2112($v1));
$v2152 = (new __autoload_2112($v1));
$v2153 = __autoload_2112::$__autoload;
$v2154 = ($v1->__autoload);
$v2155 = (__autoload_2112::$__autoload = $v1);
$v2156 = ($v1->__autoload += $v1);
$v2157 = __autoload_2112::$__autoload;
$v2158 = $v1::$__autoload;
$v2159 = (__autoload_2112::$__autoload = $v1);
$v2160 = ($v1::$__autoload += $v1);
$v2161 = __autoload_2112::__autoload;
$v2162 = $v1::__autoload;
$v2163 = $v1;
$v2164 = $v1;
$v2165 = ($GLOBALS['__autoload'] ?? null);
$v2166 = __autoload_2112::class;
$v2167 = (isset($this) ? $this : null);
$v2168 = ($__autoload ?? null);
unset($v1->__autoload);
try {
}
catch (__autoload_2112|Other) {
}
function __assert_2172(&$v2173 = null) {
}
#[\AllowDynamicProperties]
class __assert_2174 {
    private $__assert;
    private const __assert = null;
    private $x;
    private const x = null;
    public function __assert($v2176 = null) {
        $v2177 = null;
        $v2178 = __const('parent::__assert');
    }
    public static function __assert_2179($v2180 = null) {
        $v2181 = null;
        $v2182 = __const('parent::__assert');
    }
    public function get___assert($v2184 = null) {
        $v2185 = null;
        $v2186 = __const('parent::__assert');
    }
    public static function get___assert_2187($v2188 = null) {
        $v2189 = null;
        $v2190 = __const('parent::__assert');
    }
    public function set___assert($v2192 = null) {
        $v2193 = null;
        $v2194 = __const('parent::__assert');
    }
    public static function set___assert_2195($v2196 = null) {
        $v2197 = null;
        $v2198 = __const('parent::__assert');
    }
    public function __construct($v2200 = null) {
        $v2201 = null;
        $v2202 = __const('parent::__assert');
    }
    public function __construct_2203($v2204 = null) {
        $v2205 = null;
        $v2206 = __const('parent::__assert');
    }
}
$v2207 = __assert_2172($v1);
$v2208 = __assert_2172($v1);
$v2209 = __assert_2172(__assert: $v1);
$v2210 = __send($v1, '__assert', $v1);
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
function __clone_2234(&$v2235 = null) {
}
#[\AllowDynamicProperties]
class __clone_2236 {
    private $__clone;
    private const __clone = null;
    private $x;
    private const x = null;
    public function __clone_2237($v2238 = null) {
        $v2239 = null;
        $v2240 = __const('parent::__clone');
    }
    public static function __clone_2241($v2242 = null) {
        $v2243 = null;
        $v2244 = __const('parent::__clone');
    }
    public function get___clone($v2246 = null) {
        $v2247 = null;
        $v2248 = __const('parent::__clone');
    }
    public static function get___clone_2249($v2250 = null) {
        $v2251 = null;
        $v2252 = __const('parent::__clone');
    }
    public function set___clone($v2254 = null) {
        $v2255 = null;
        $v2256 = __const('parent::__clone');
    }
    public static function set___clone_2257($v2258 = null) {
        $v2259 = null;
        $v2260 = __const('parent::__clone');
    }
    public function __construct($v2262 = null) {
        $v2263 = null;
        $v2264 = __const('parent::__clone');
    }
    public function __construct_2265($v2266 = null) {
        $v2267 = null;
        $v2268 = __const('parent::__clone');
    }
}
$v2269 = __clone_2234($v1);
$v2270 = __clone_2234($v1);
$v2271 = __clone_2234(__clone: $v1);
$v2272 = __send($v1, '__clone', $v1);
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
function _x23private_2296(&$v2297 = null) {
}
#[\AllowDynamicProperties]
class _x23private_2298 {
    private $_x23private;
    private const _x23private = null;
    private $x;
    private const x = null;
    public function _x23private($v2300 = null) {
        $v2301 = null;
        $v2302 = __const('parent::#private');
    }
    public static function _x23private_2303($v2304 = null) {
        $v2305 = null;
        $v2306 = __const('parent::#private');
    }
    public function get__x23private($v2308 = null) {
        $v2309 = null;
        $v2310 = __const('parent::#private');
    }
    public static function get__x23private_2311($v2312 = null) {
        $v2313 = null;
        $v2314 = __const('parent::#private');
    }
    public function set__x23private($v2316 = null) {
        $v2317 = null;
        $v2318 = __const('parent::#private');
    }
    public static function set__x23private_2319($v2320 = null) {
        $v2321 = null;
        $v2322 = __const('parent::#private');
    }
    public function __construct($v2324 = null) {
        $v2325 = null;
        $v2326 = __const('parent::#private');
    }
    public function __construct_2327($v2328 = null) {
        $v2329 = null;
        $v2330 = __const('parent::#private');
    }
}
$v2331 = _x23private_2296($v1);
$v2332 = _x23private_2296($v1);
$v2333 = _x23private_2296(_x23private: $v1);
$v2334 = __send($v1, '_x23private', $v1);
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
function null_2358(&$v2359 = null) {
}
#[\AllowDynamicProperties]
class null_2360 {
    private $null;
    private const null = null;
    private $x;
    private const x = null;
    public function null($v2362 = null) {
        $v2363 = null;
        $v2364 = __const('parent::null');
    }
    public static function null_2365($v2366 = null) {
        $v2367 = null;
        $v2368 = __const('parent::null');
    }
    public function get_null($v2370 = null) {
        $v2371 = null;
        $v2372 = __const('parent::null');
    }
    public static function get_null_2373($v2374 = null) {
        $v2375 = null;
        $v2376 = __const('parent::null');
    }
    public function set_null($v2378 = null) {
        $v2379 = null;
        $v2380 = __const('parent::null');
    }
    public static function set_null_2381($v2382 = null) {
        $v2383 = null;
        $v2384 = __const('parent::null');
    }
    public function __construct($v2386 = null) {
        $v2387 = null;
        $v2388 = __const('parent::null');
    }
    public function __construct_2389($v2390 = null) {
        $v2391 = null;
        $v2392 = __const('parent::null');
    }
}
$v2393 = null_2358($v1);
$v2394 = null_2358($v1);
$v2395 = null_2358(null: $v1);
$v2396 = __send($v1, 'null', $v1);
$v2397 = null_2360::null($v1);
$v2398 = null_2360::null($v1);
$v2399 = (new null_2360($v1));
$v2400 = (new null_2360($v1));
$v2401 = null_2360::$null;
$v2402 = ($v1->null);
$v2403 = (null_2360::$null = $v1);
$v2404 = ($v1->null += $v1);
$v2405 = null_2360::$null;
$v2406 = $v1::$null;
$v2407 = (null_2360::$null = $v1);
$v2408 = ($v1::$null += $v1);
$v2409 = null_2360::null;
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
catch (null_2360|Other) {
}
function true_2420(&$v2421 = null) {
}
#[\AllowDynamicProperties]
class true_2422 {
    private $true;
    private const true = null;
    private $x;
    private const x = null;
    public function true($v2424 = null) {
        $v2425 = null;
        $v2426 = __const('parent::true');
    }
    public static function true_2427($v2428 = null) {
        $v2429 = null;
        $v2430 = __const('parent::true');
    }
    public function get_true($v2432 = null) {
        $v2433 = null;
        $v2434 = __const('parent::true');
    }
    public static function get_true_2435($v2436 = null) {
        $v2437 = null;
        $v2438 = __const('parent::true');
    }
    public function set_true($v2440 = null) {
        $v2441 = null;
        $v2442 = __const('parent::true');
    }
    public static function set_true_2443($v2444 = null) {
        $v2445 = null;
        $v2446 = __const('parent::true');
    }
    public function __construct($v2448 = null) {
        $v2449 = null;
        $v2450 = __const('parent::true');
    }
    public function __construct_2451($v2452 = null) {
        $v2453 = null;
        $v2454 = __const('parent::true');
    }
}
$v2455 = true_2420($v1);
$v2456 = true_2420($v1);
$v2457 = true_2420(true: $v1);
$v2458 = __send($v1, 'true', $v1);
$v2459 = true_2422::true($v1);
$v2460 = true_2422::true($v1);
$v2461 = (new true_2422($v1));
$v2462 = (new true_2422($v1));
$v2463 = true_2422::$true;
$v2464 = ($v1->true);
$v2465 = (true_2422::$true = $v1);
$v2466 = ($v1->true += $v1);
$v2467 = true_2422::$true;
$v2468 = $v1::$true;
$v2469 = (true_2422::$true = $v1);
$v2470 = ($v1::$true += $v1);
$v2471 = true_2422::true;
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
catch (true_2422|Other) {
}
