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
#[\AllowDynamicProperties]
class R0False_1 {
    public function getcode() {
        $v3 = 1;
        return $v3;
    }
    public function getcode_5() {
        if (false) {
            yield;
        }
        $v6 = 1;
        return $v6;
    }
    public function getfile() {
        $v9 = 1;
        return $v9;
    }
    public function getfile_11() {
        if (false) {
            yield;
        }
        $v12 = 1;
        return $v12;
    }
    public function getline() {
        $v15 = 1;
        return $v15;
    }
    public function getline_17() {
        if (false) {
            yield;
        }
        $v18 = 1;
        return $v18;
    }
    public function getmessage() {
        $v21 = 1;
        return $v21;
    }
    public function getmessage_23() {
        if (false) {
            yield;
        }
        $v24 = 1;
        return $v24;
    }
    public function getprevious() {
        $v27 = 1;
        return $v27;
    }
    public function getprevious_29() {
        if (false) {
            yield;
        }
        $v30 = 1;
        return $v30;
    }
    public function gettrace() {
        $v33 = 1;
        return $v33;
    }
    public function gettrace_35() {
        if (false) {
            yield;
        }
        $v36 = 1;
        return $v36;
    }
    public function gettraceasstring() {
        $v39 = 1;
        return $v39;
    }
    public function gettraceasstring_41() {
        if (false) {
            yield;
        }
        $v42 = 1;
        return $v42;
    }
}
#[\AllowDynamicProperties]
class R0True_44 {
    public static function getcode() {
        $v46 = 1;
        return $v46;
    }
    public static function getcode_48() {
        if (false) {
            yield;
        }
        $v49 = 1;
        return $v49;
    }
    public static function getfile() {
        $v52 = 1;
        return $v52;
    }
    public static function getfile_54() {
        if (false) {
            yield;
        }
        $v55 = 1;
        return $v55;
    }
    public static function getline() {
        $v58 = 1;
        return $v58;
    }
    public static function getline_60() {
        if (false) {
            yield;
        }
        $v61 = 1;
        return $v61;
    }
    public static function getmessage() {
        $v64 = 1;
        return $v64;
    }
    public static function getmessage_66() {
        if (false) {
            yield;
        }
        $v67 = 1;
        return $v67;
    }
    public static function getprevious() {
        $v70 = 1;
        return $v70;
    }
    public static function getprevious_72() {
        if (false) {
            yield;
        }
        $v73 = 1;
        return $v73;
    }
    public static function gettrace() {
        $v76 = 1;
        return $v76;
    }
    public static function gettrace_78() {
        if (false) {
            yield;
        }
        $v79 = 1;
        return $v79;
    }
    public static function gettraceasstring() {
        $v82 = 1;
        return $v82;
    }
    public static function gettraceasstring_84() {
        if (false) {
            yield;
        }
        $v85 = 1;
        return $v85;
    }
}
#[\AllowDynamicProperties]
class R1False_87 {
    public function getcode() {
        $v89 = 1;
        return $v89;
    }
    public function getcode_91() {
        if (false) {
            yield;
        }
        $v92 = 1;
        return $v92;
    }
    public function getfile() {
        $v95 = 1;
        return $v95;
    }
    public function getfile_97() {
        if (false) {
            yield;
        }
        $v98 = 1;
        return $v98;
    }
    public function getline() {
        $v101 = 1;
        return $v101;
    }
    public function getline_103() {
        if (false) {
            yield;
        }
        $v104 = 1;
        return $v104;
    }
    public function getmessage() {
        $v107 = 1;
        return $v107;
    }
    public function getmessage_109() {
        if (false) {
            yield;
        }
        $v110 = 1;
        return $v110;
    }
    public function getprevious() {
        $v113 = 1;
        return $v113;
    }
    public function getprevious_115() {
        if (false) {
            yield;
        }
        $v116 = 1;
        return $v116;
    }
    public function gettrace() {
        $v119 = 1;
        return $v119;
    }
    public function gettrace_121() {
        if (false) {
            yield;
        }
        $v122 = 1;
        return $v122;
    }
    public function gettraceasstring() {
        $v125 = 1;
        return $v125;
    }
    public function gettraceasstring_127() {
        if (false) {
            yield;
        }
        $v128 = 1;
        return $v128;
    }
}
#[\AllowDynamicProperties]
class R1True_130 {
    public static function getcode() {
        $v132 = 1;
        return $v132;
    }
    public static function getcode_134() {
        if (false) {
            yield;
        }
        $v135 = 1;
        return $v135;
    }
    public static function getfile() {
        $v138 = 1;
        return $v138;
    }
    public static function getfile_140() {
        if (false) {
            yield;
        }
        $v141 = 1;
        return $v141;
    }
    public static function getline() {
        $v144 = 1;
        return $v144;
    }
    public static function getline_146() {
        if (false) {
            yield;
        }
        $v147 = 1;
        return $v147;
    }
    public static function getmessage() {
        $v150 = 1;
        return $v150;
    }
    public static function getmessage_152() {
        if (false) {
            yield;
        }
        $v153 = 1;
        return $v153;
    }
    public static function getprevious() {
        $v156 = 1;
        return $v156;
    }
    public static function getprevious_158() {
        if (false) {
            yield;
        }
        $v159 = 1;
        return $v159;
    }
    public static function gettrace() {
        $v162 = 1;
        return $v162;
    }
    public static function gettrace_164() {
        if (false) {
            yield;
        }
        $v165 = 1;
        return $v165;
    }
    public static function gettraceasstring() {
        $v168 = 1;
        return $v168;
    }
    public static function gettraceasstring_170() {
        if (false) {
            yield;
        }
        $v171 = 1;
        return $v171;
    }
}
#[\AllowDynamicProperties]
class R2False_173 {
    public function getcode() {
        $v175 = 1;
        return $v175;
    }
    public function getcode_177() {
        if (false) {
            yield;
        }
        $v178 = 1;
        return $v178;
    }
    public function getfile() {
        $v181 = 1;
        return $v181;
    }
    public function getfile_183() {
        if (false) {
            yield;
        }
        $v184 = 1;
        return $v184;
    }
    public function getline() {
        $v187 = 1;
        return $v187;
    }
    public function getline_189() {
        if (false) {
            yield;
        }
        $v190 = 1;
        return $v190;
    }
    public function getmessage() {
        $v193 = 1;
        return $v193;
    }
    public function getmessage_195() {
        if (false) {
            yield;
        }
        $v196 = 1;
        return $v196;
    }
    public function getprevious() {
        $v199 = 1;
        return $v199;
    }
    public function getprevious_201() {
        if (false) {
            yield;
        }
        $v202 = 1;
        return $v202;
    }
    public function gettrace() {
        $v205 = 1;
        return $v205;
    }
    public function gettrace_207() {
        if (false) {
            yield;
        }
        $v208 = 1;
        return $v208;
    }
    public function gettraceasstring() {
        $v211 = 1;
        return $v211;
    }
    public function gettraceasstring_213() {
        if (false) {
            yield;
        }
        $v214 = 1;
        return $v214;
    }
}
#[\AllowDynamicProperties]
class R2True_216 {
    public static function getcode() {
        $v218 = 1;
        return $v218;
    }
    public static function getcode_220() {
        if (false) {
            yield;
        }
        $v221 = 1;
        return $v221;
    }
    public static function getfile() {
        $v224 = 1;
        return $v224;
    }
    public static function getfile_226() {
        if (false) {
            yield;
        }
        $v227 = 1;
        return $v227;
    }
    public static function getline() {
        $v230 = 1;
        return $v230;
    }
    public static function getline_232() {
        if (false) {
            yield;
        }
        $v233 = 1;
        return $v233;
    }
    public static function getmessage() {
        $v236 = 1;
        return $v236;
    }
    public static function getmessage_238() {
        if (false) {
            yield;
        }
        $v239 = 1;
        return $v239;
    }
    public static function getprevious() {
        $v242 = 1;
        return $v242;
    }
    public static function getprevious_244() {
        if (false) {
            yield;
        }
        $v245 = 1;
        return $v245;
    }
    public static function gettrace() {
        $v248 = 1;
        return $v248;
    }
    public static function gettrace_250() {
        if (false) {
            yield;
        }
        $v251 = 1;
        return $v251;
    }
    public static function gettraceasstring() {
        $v254 = 1;
        return $v254;
    }
    public static function gettraceasstring_256() {
        if (false) {
            yield;
        }
        $v257 = 1;
        return $v257;
    }
}
#[\AllowDynamicProperties]
class R3False_259 {
    public function getcode() {
        $v261 = 1;
        return $v261;
    }
    public function getcode_263() {
        if (false) {
            yield;
        }
        $v264 = 1;
        return $v264;
    }
    public function getfile() {
        $v267 = 1;
        return $v267;
    }
    public function getfile_269() {
        if (false) {
            yield;
        }
        $v270 = 1;
        return $v270;
    }
    public function getline() {
        $v273 = 1;
        return $v273;
    }
    public function getline_275() {
        if (false) {
            yield;
        }
        $v276 = 1;
        return $v276;
    }
    public function getmessage() {
        $v279 = 1;
        return $v279;
    }
    public function getmessage_281() {
        if (false) {
            yield;
        }
        $v282 = 1;
        return $v282;
    }
    public function getprevious() {
        $v285 = 1;
        return $v285;
    }
    public function getprevious_287() {
        if (false) {
            yield;
        }
        $v288 = 1;
        return $v288;
    }
    public function gettrace() {
        $v291 = 1;
        return $v291;
    }
    public function gettrace_293() {
        if (false) {
            yield;
        }
        $v294 = 1;
        return $v294;
    }
    public function gettraceasstring() {
        $v297 = 1;
        return $v297;
    }
    public function gettraceasstring_299() {
        if (false) {
            yield;
        }
        $v300 = 1;
        return $v300;
    }
}
#[\AllowDynamicProperties]
class R3True_302 {
    public static function getcode() {
        $v304 = 1;
        return $v304;
    }
    public static function getcode_306() {
        if (false) {
            yield;
        }
        $v307 = 1;
        return $v307;
    }
    public static function getfile() {
        $v310 = 1;
        return $v310;
    }
    public static function getfile_312() {
        if (false) {
            yield;
        }
        $v313 = 1;
        return $v313;
    }
    public static function getline() {
        $v316 = 1;
        return $v316;
    }
    public static function getline_318() {
        if (false) {
            yield;
        }
        $v319 = 1;
        return $v319;
    }
    public static function getmessage() {
        $v322 = 1;
        return $v322;
    }
    public static function getmessage_324() {
        if (false) {
            yield;
        }
        $v325 = 1;
        return $v325;
    }
    public static function getprevious() {
        $v328 = 1;
        return $v328;
    }
    public static function getprevious_330() {
        if (false) {
            yield;
        }
        $v331 = 1;
        return $v331;
    }
    public static function gettrace() {
        $v334 = 1;
        return $v334;
    }
    public static function gettrace_336() {
        if (false) {
            yield;
        }
        $v337 = 1;
        return $v337;
    }
    public static function gettraceasstring() {
        $v340 = 1;
        return $v340;
    }
    public static function gettraceasstring_342() {
        if (false) {
            yield;
        }
        $v343 = 1;
        return $v343;
    }
}
#[\AllowDynamicProperties]
class R4False_345 {
    public function getcode() {
        $v347 = 1;
        return $v347;
    }
    public function getcode_349() {
        if (false) {
            yield;
        }
        $v350 = 1;
        return $v350;
    }
    public function getfile() {
        $v353 = 1;
        return $v353;
    }
    public function getfile_355() {
        if (false) {
            yield;
        }
        $v356 = 1;
        return $v356;
    }
    public function getline() {
        $v359 = 1;
        return $v359;
    }
    public function getline_361() {
        if (false) {
            yield;
        }
        $v362 = 1;
        return $v362;
    }
    public function getmessage() {
        $v365 = 1;
        return $v365;
    }
    public function getmessage_367() {
        if (false) {
            yield;
        }
        $v368 = 1;
        return $v368;
    }
    public function getprevious() {
        $v371 = 1;
        return $v371;
    }
    public function getprevious_373() {
        if (false) {
            yield;
        }
        $v374 = 1;
        return $v374;
    }
    public function gettrace() {
        $v377 = 1;
        return $v377;
    }
    public function gettrace_379() {
        if (false) {
            yield;
        }
        $v380 = 1;
        return $v380;
    }
    public function gettraceasstring() {
        $v383 = 1;
        return $v383;
    }
    public function gettraceasstring_385() {
        if (false) {
            yield;
        }
        $v386 = 1;
        return $v386;
    }
}
#[\AllowDynamicProperties]
class R4True_388 {
    public static function getcode() {
        $v390 = 1;
        return $v390;
    }
    public static function getcode_392() {
        if (false) {
            yield;
        }
        $v393 = 1;
        return $v393;
    }
    public static function getfile() {
        $v396 = 1;
        return $v396;
    }
    public static function getfile_398() {
        if (false) {
            yield;
        }
        $v399 = 1;
        return $v399;
    }
    public static function getline() {
        $v402 = 1;
        return $v402;
    }
    public static function getline_404() {
        if (false) {
            yield;
        }
        $v405 = 1;
        return $v405;
    }
    public static function getmessage() {
        $v408 = 1;
        return $v408;
    }
    public static function getmessage_410() {
        if (false) {
            yield;
        }
        $v411 = 1;
        return $v411;
    }
    public static function getprevious() {
        $v414 = 1;
        return $v414;
    }
    public static function getprevious_416() {
        if (false) {
            yield;
        }
        $v417 = 1;
        return $v417;
    }
    public static function gettrace() {
        $v420 = 1;
        return $v420;
    }
    public static function gettrace_422() {
        if (false) {
            yield;
        }
        $v423 = 1;
        return $v423;
    }
    public static function gettraceasstring() {
        $v426 = 1;
        return $v426;
    }
    public static function gettraceasstring_428() {
        if (false) {
            yield;
        }
        $v429 = 1;
        return $v429;
    }
}
#[\AllowDynamicProperties]
class R5False_431 {
    public function getcode() {
        $v433 = 1;
        return $v433;
    }
    public function getcode_435() {
        if (false) {
            yield;
        }
        $v436 = 1;
        return $v436;
    }
    public function getfile() {
        $v439 = 1;
        return $v439;
    }
    public function getfile_441() {
        if (false) {
            yield;
        }
        $v442 = 1;
        return $v442;
    }
    public function getline() {
        $v445 = 1;
        return $v445;
    }
    public function getline_447() {
        if (false) {
            yield;
        }
        $v448 = 1;
        return $v448;
    }
    public function getmessage() {
        $v451 = 1;
        return $v451;
    }
    public function getmessage_453() {
        if (false) {
            yield;
        }
        $v454 = 1;
        return $v454;
    }
    public function getprevious() {
        $v457 = 1;
        return $v457;
    }
    public function getprevious_459() {
        if (false) {
            yield;
        }
        $v460 = 1;
        return $v460;
    }
    public function gettrace() {
        $v463 = 1;
        return $v463;
    }
    public function gettrace_465() {
        if (false) {
            yield;
        }
        $v466 = 1;
        return $v466;
    }
    public function gettraceasstring() {
        $v469 = 1;
        return $v469;
    }
    public function gettraceasstring_471() {
        if (false) {
            yield;
        }
        $v472 = 1;
        return $v472;
    }
}
#[\AllowDynamicProperties]
class R5True_474 {
    public static function getcode() {
        $v476 = 1;
        return $v476;
    }
    public static function getcode_478() {
        if (false) {
            yield;
        }
        $v479 = 1;
        return $v479;
    }
    public static function getfile() {
        $v482 = 1;
        return $v482;
    }
    public static function getfile_484() {
        if (false) {
            yield;
        }
        $v485 = 1;
        return $v485;
    }
    public static function getline() {
        $v488 = 1;
        return $v488;
    }
    public static function getline_490() {
        if (false) {
            yield;
        }
        $v491 = 1;
        return $v491;
    }
    public static function getmessage() {
        $v494 = 1;
        return $v494;
    }
    public static function getmessage_496() {
        if (false) {
            yield;
        }
        $v497 = 1;
        return $v497;
    }
    public static function getprevious() {
        $v500 = 1;
        return $v500;
    }
    public static function getprevious_502() {
        if (false) {
            yield;
        }
        $v503 = 1;
        return $v503;
    }
    public static function gettrace() {
        $v506 = 1;
        return $v506;
    }
    public static function gettrace_508() {
        if (false) {
            yield;
        }
        $v509 = 1;
        return $v509;
    }
    public static function gettraceasstring() {
        $v512 = 1;
        return $v512;
    }
    public static function gettraceasstring_514() {
        if (false) {
            yield;
        }
        $v515 = 1;
        return $v515;
    }
}
#[\AllowDynamicProperties]
class R6False_517 {
    public function getcode() {
        $v519 = 1;
        return $v519;
    }
    public function getcode_521() {
        if (false) {
            yield;
        }
        $v522 = 1;
        return $v522;
    }
    public function getfile() {
        $v525 = 1;
        return $v525;
    }
    public function getfile_527() {
        if (false) {
            yield;
        }
        $v528 = 1;
        return $v528;
    }
    public function getline() {
        $v531 = 1;
        return $v531;
    }
    public function getline_533() {
        if (false) {
            yield;
        }
        $v534 = 1;
        return $v534;
    }
    public function getmessage() {
        $v537 = 1;
        return $v537;
    }
    public function getmessage_539() {
        if (false) {
            yield;
        }
        $v540 = 1;
        return $v540;
    }
    public function getprevious() {
        $v543 = 1;
        return $v543;
    }
    public function getprevious_545() {
        if (false) {
            yield;
        }
        $v546 = 1;
        return $v546;
    }
    public function gettrace() {
        $v549 = 1;
        return $v549;
    }
    public function gettrace_551() {
        if (false) {
            yield;
        }
        $v552 = 1;
        return $v552;
    }
    public function gettraceasstring() {
        $v555 = 1;
        return $v555;
    }
    public function gettraceasstring_557() {
        if (false) {
            yield;
        }
        $v558 = 1;
        return $v558;
    }
}
#[\AllowDynamicProperties]
class R6True_560 {
    public static function getcode() {
        $v562 = 1;
        return $v562;
    }
    public static function getcode_564() {
        if (false) {
            yield;
        }
        $v565 = 1;
        return $v565;
    }
    public static function getfile() {
        $v568 = 1;
        return $v568;
    }
    public static function getfile_570() {
        if (false) {
            yield;
        }
        $v571 = 1;
        return $v571;
    }
    public static function getline() {
        $v574 = 1;
        return $v574;
    }
    public static function getline_576() {
        if (false) {
            yield;
        }
        $v577 = 1;
        return $v577;
    }
    public static function getmessage() {
        $v580 = 1;
        return $v580;
    }
    public static function getmessage_582() {
        if (false) {
            yield;
        }
        $v583 = 1;
        return $v583;
    }
    public static function getprevious() {
        $v586 = 1;
        return $v586;
    }
    public static function getprevious_588() {
        if (false) {
            yield;
        }
        $v589 = 1;
        return $v589;
    }
    public static function gettrace() {
        $v592 = 1;
        return $v592;
    }
    public static function gettrace_594() {
        if (false) {
            yield;
        }
        $v595 = 1;
        return $v595;
    }
    public static function gettraceasstring() {
        $v598 = 1;
        return $v598;
    }
    public static function gettraceasstring_600() {
        if (false) {
            yield;
        }
        $v601 = 1;
        return $v601;
    }
}
#[\AllowDynamicProperties]
class R7False_603 {
    public function __serialize() {
        $v605 = 1;
        return $v605;
    }
    public function __serialize_607() {
        if (false) {
            yield;
        }
        $v608 = 1;
        return $v608;
    }
    public function __set_state_610() {
        $v611 = 1;
        return $v611;
    }
    public function __set_state_613() {
        if (false) {
            yield;
        }
        $v614 = 1;
        return $v614;
    }
    public function __unserialize_616() {
        $v617 = 1;
        return $v617;
    }
    public function __unserialize_619() {
        if (false) {
            yield;
        }
        $v620 = 1;
        return $v620;
    }
    public function createfromdatestring() {
        $v623 = 1;
        return $v623;
    }
    public function createfromdatestring_625() {
        if (false) {
            yield;
        }
        $v626 = 1;
        return $v626;
    }
}
#[\AllowDynamicProperties]
class R7True_628 {
    public static function __serialize_629() {
        $v630 = 1;
        return $v630;
    }
    public static function __serialize_632() {
        if (false) {
            yield;
        }
        $v633 = 1;
        return $v633;
    }
    public static function __set_state_635() {
        $v636 = 1;
        return $v636;
    }
    public static function __set_state_638() {
        if (false) {
            yield;
        }
        $v639 = 1;
        return $v639;
    }
    public static function __unserialize_641() {
        $v642 = 1;
        return $v642;
    }
    public static function __unserialize_644() {
        if (false) {
            yield;
        }
        $v645 = 1;
        return $v645;
    }
    public static function createfromdatestring() {
        $v648 = 1;
        return $v648;
    }
    public static function createfromdatestring_650() {
        if (false) {
            yield;
        }
        $v651 = 1;
        return $v651;
    }
}
#[\AllowDynamicProperties]
class R8False_653 {
    public function __serialize() {
        $v655 = 1;
        return $v655;
    }
    public function __serialize_657() {
        if (false) {
            yield;
        }
        $v658 = 1;
        return $v658;
    }
    public function __set_state_660() {
        $v661 = 1;
        return $v661;
    }
    public function __set_state_663() {
        if (false) {
            yield;
        }
        $v664 = 1;
        return $v664;
    }
    public function __unserialize_666() {
        $v667 = 1;
        return $v667;
    }
    public function __unserialize_669() {
        if (false) {
            yield;
        }
        $v670 = 1;
        return $v670;
    }
    public function getiterator() {
        $v673 = 1;
        return $v673;
    }
    public function getiterator_675() {
        if (false) {
            yield;
        }
        $v676 = 1;
        return $v676;
    }
}
#[\AllowDynamicProperties]
class R8True_678 {
    public static function __serialize_679() {
        $v680 = 1;
        return $v680;
    }
    public static function __serialize_682() {
        if (false) {
            yield;
        }
        $v683 = 1;
        return $v683;
    }
    public static function __set_state_685() {
        $v686 = 1;
        return $v686;
    }
    public static function __set_state_688() {
        if (false) {
            yield;
        }
        $v689 = 1;
        return $v689;
    }
    public static function __unserialize_691() {
        $v692 = 1;
        return $v692;
    }
    public static function __unserialize_694() {
        if (false) {
            yield;
        }
        $v695 = 1;
        return $v695;
    }
    public static function getiterator() {
        $v698 = 1;
        return $v698;
    }
    public static function getiterator_700() {
        if (false) {
            yield;
        }
        $v701 = 1;
        return $v701;
    }
}
#[\AllowDynamicProperties]
class R9False_703 {
    public function __serialize() {
        $v705 = 1;
        return $v705;
    }
    public function __serialize_707() {
        if (false) {
            yield;
        }
        $v708 = 1;
        return $v708;
    }
    public function __set_state_710() {
        $v711 = 1;
        return $v711;
    }
    public function __set_state_713() {
        if (false) {
            yield;
        }
        $v714 = 1;
        return $v714;
    }
    public function __unserialize_716() {
        $v717 = 1;
        return $v717;
    }
    public function __unserialize_719() {
        if (false) {
            yield;
        }
        $v720 = 1;
        return $v720;
    }
    public function createfromformat() {
        $v723 = 1;
        return $v723;
    }
    public function createfromformat_725() {
        if (false) {
            yield;
        }
        $v726 = 1;
        return $v726;
    }
    public function createfromimmutable() {
        $v729 = 1;
        return $v729;
    }
    public function createfromimmutable_731() {
        if (false) {
            yield;
        }
        $v732 = 1;
        return $v732;
    }
    public function createfrominterface() {
        $v735 = 1;
        return $v735;
    }
    public function createfrominterface_737() {
        if (false) {
            yield;
        }
        $v738 = 1;
        return $v738;
    }
    public function getlasterrors() {
        $v741 = 1;
        return $v741;
    }
    public function getlasterrors_743() {
        if (false) {
            yield;
        }
        $v744 = 1;
        return $v744;
    }
}
#[\AllowDynamicProperties]
class R9True_746 {
    public static function __serialize_747() {
        $v748 = 1;
        return $v748;
    }
    public static function __serialize_750() {
        if (false) {
            yield;
        }
        $v751 = 1;
        return $v751;
    }
    public static function __set_state_753() {
        $v754 = 1;
        return $v754;
    }
    public static function __set_state_756() {
        if (false) {
            yield;
        }
        $v757 = 1;
        return $v757;
    }
    public static function __unserialize_759() {
        $v760 = 1;
        return $v760;
    }
    public static function __unserialize_762() {
        if (false) {
            yield;
        }
        $v763 = 1;
        return $v763;
    }
    public static function createfromformat() {
        $v766 = 1;
        return $v766;
    }
    public static function createfromformat_768() {
        if (false) {
            yield;
        }
        $v769 = 1;
        return $v769;
    }
    public static function createfromimmutable() {
        $v772 = 1;
        return $v772;
    }
    public static function createfromimmutable_774() {
        if (false) {
            yield;
        }
        $v775 = 1;
        return $v775;
    }
    public static function createfrominterface() {
        $v778 = 1;
        return $v778;
    }
    public static function createfrominterface_780() {
        if (false) {
            yield;
        }
        $v781 = 1;
        return $v781;
    }
    public static function getlasterrors() {
        $v784 = 1;
        return $v784;
    }
    public static function getlasterrors_786() {
        if (false) {
            yield;
        }
        $v787 = 1;
        return $v787;
    }
}
#[\AllowDynamicProperties]
class R10False_789 {
    public function __serialize() {
        $v791 = 1;
        return $v791;
    }
    public function __serialize_793() {
        if (false) {
            yield;
        }
        $v794 = 1;
        return $v794;
    }
    public function __set_state_796() {
        $v797 = 1;
        return $v797;
    }
    public function __set_state_799() {
        if (false) {
            yield;
        }
        $v800 = 1;
        return $v800;
    }
    public function __unserialize_802() {
        $v803 = 1;
        return $v803;
    }
    public function __unserialize_805() {
        if (false) {
            yield;
        }
        $v806 = 1;
        return $v806;
    }
    public function createfromformat() {
        $v809 = 1;
        return $v809;
    }
    public function createfromformat_811() {
        if (false) {
            yield;
        }
        $v812 = 1;
        return $v812;
    }
    public function createfrominterface() {
        $v815 = 1;
        return $v815;
    }
    public function createfrominterface_817() {
        if (false) {
            yield;
        }
        $v818 = 1;
        return $v818;
    }
    public function createfrommutable() {
        $v821 = 1;
        return $v821;
    }
    public function createfrommutable_823() {
        if (false) {
            yield;
        }
        $v824 = 1;
        return $v824;
    }
    public function getlasterrors() {
        $v827 = 1;
        return $v827;
    }
    public function getlasterrors_829() {
        if (false) {
            yield;
        }
        $v830 = 1;
        return $v830;
    }
}
#[\AllowDynamicProperties]
class R10True_832 {
    public static function __serialize_833() {
        $v834 = 1;
        return $v834;
    }
    public static function __serialize_836() {
        if (false) {
            yield;
        }
        $v837 = 1;
        return $v837;
    }
    public static function __set_state_839() {
        $v840 = 1;
        return $v840;
    }
    public static function __set_state_842() {
        if (false) {
            yield;
        }
        $v843 = 1;
        return $v843;
    }
    public static function __unserialize_845() {
        $v846 = 1;
        return $v846;
    }
    public static function __unserialize_848() {
        if (false) {
            yield;
        }
        $v849 = 1;
        return $v849;
    }
    public static function createfromformat() {
        $v852 = 1;
        return $v852;
    }
    public static function createfromformat_854() {
        if (false) {
            yield;
        }
        $v855 = 1;
        return $v855;
    }
    public static function createfrominterface() {
        $v858 = 1;
        return $v858;
    }
    public static function createfrominterface_860() {
        if (false) {
            yield;
        }
        $v861 = 1;
        return $v861;
    }
    public static function createfrommutable() {
        $v864 = 1;
        return $v864;
    }
    public static function createfrommutable_866() {
        if (false) {
            yield;
        }
        $v867 = 1;
        return $v867;
    }
    public static function getlasterrors() {
        $v870 = 1;
        return $v870;
    }
    public static function getlasterrors_872() {
        if (false) {
            yield;
        }
        $v873 = 1;
        return $v873;
    }
}
#[\AllowDynamicProperties]
class R11False_875 {
    public function __serialize() {
        $v877 = 1;
        return $v877;
    }
    public function __serialize_879() {
        if (false) {
            yield;
        }
        $v880 = 1;
        return $v880;
    }
    public function __set_state_882() {
        $v883 = 1;
        return $v883;
    }
    public function __set_state_885() {
        if (false) {
            yield;
        }
        $v886 = 1;
        return $v886;
    }
    public function __unserialize_888() {
        $v889 = 1;
        return $v889;
    }
    public function __unserialize_891() {
        if (false) {
            yield;
        }
        $v892 = 1;
        return $v892;
    }
    public function listabbreviations() {
        $v895 = 1;
        return $v895;
    }
    public function listabbreviations_897() {
        if (false) {
            yield;
        }
        $v898 = 1;
        return $v898;
    }
    public function listidentifiers() {
        $v901 = 1;
        return $v901;
    }
    public function listidentifiers_903() {
        if (false) {
            yield;
        }
        $v904 = 1;
        return $v904;
    }
}
#[\AllowDynamicProperties]
class R11True_906 {
    public static function __serialize_907() {
        $v908 = 1;
        return $v908;
    }
    public static function __serialize_910() {
        if (false) {
            yield;
        }
        $v911 = 1;
        return $v911;
    }
    public static function __set_state_913() {
        $v914 = 1;
        return $v914;
    }
    public static function __set_state_916() {
        if (false) {
            yield;
        }
        $v917 = 1;
        return $v917;
    }
    public static function __unserialize_919() {
        $v920 = 1;
        return $v920;
    }
    public static function __unserialize_922() {
        if (false) {
            yield;
        }
        $v923 = 1;
        return $v923;
    }
    public static function listabbreviations() {
        $v926 = 1;
        return $v926;
    }
    public static function listabbreviations_928() {
        if (false) {
            yield;
        }
        $v929 = 1;
        return $v929;
    }
    public static function listidentifiers() {
        $v932 = 1;
        return $v932;
    }
    public static function listidentifiers_934() {
        if (false) {
            yield;
        }
        $v935 = 1;
        return $v935;
    }
}
#[\AllowDynamicProperties]
class R12False_937 {
    public function getcode() {
        $v939 = 1;
        return $v939;
    }
    public function getcode_941() {
        if (false) {
            yield;
        }
        $v942 = 1;
        return $v942;
    }
    public function getfile() {
        $v945 = 1;
        return $v945;
    }
    public function getfile_947() {
        if (false) {
            yield;
        }
        $v948 = 1;
        return $v948;
    }
    public function getline() {
        $v951 = 1;
        return $v951;
    }
    public function getline_953() {
        if (false) {
            yield;
        }
        $v954 = 1;
        return $v954;
    }
    public function getmessage() {
        $v957 = 1;
        return $v957;
    }
    public function getmessage_959() {
        if (false) {
            yield;
        }
        $v960 = 1;
        return $v960;
    }
    public function getprevious() {
        $v963 = 1;
        return $v963;
    }
    public function getprevious_965() {
        if (false) {
            yield;
        }
        $v966 = 1;
        return $v966;
    }
    public function gettrace() {
        $v969 = 1;
        return $v969;
    }
    public function gettrace_971() {
        if (false) {
            yield;
        }
        $v972 = 1;
        return $v972;
    }
    public function gettraceasstring() {
        $v975 = 1;
        return $v975;
    }
    public function gettraceasstring_977() {
        if (false) {
            yield;
        }
        $v978 = 1;
        return $v978;
    }
}
#[\AllowDynamicProperties]
class R12True_980 {
    public static function getcode() {
        $v982 = 1;
        return $v982;
    }
    public static function getcode_984() {
        if (false) {
            yield;
        }
        $v985 = 1;
        return $v985;
    }
    public static function getfile() {
        $v988 = 1;
        return $v988;
    }
    public static function getfile_990() {
        if (false) {
            yield;
        }
        $v991 = 1;
        return $v991;
    }
    public static function getline() {
        $v994 = 1;
        return $v994;
    }
    public static function getline_996() {
        if (false) {
            yield;
        }
        $v997 = 1;
        return $v997;
    }
    public static function getmessage() {
        $v1000 = 1;
        return $v1000;
    }
    public static function getmessage_1002() {
        if (false) {
            yield;
        }
        $v1003 = 1;
        return $v1003;
    }
    public static function getprevious() {
        $v1006 = 1;
        return $v1006;
    }
    public static function getprevious_1008() {
        if (false) {
            yield;
        }
        $v1009 = 1;
        return $v1009;
    }
    public static function gettrace() {
        $v1012 = 1;
        return $v1012;
    }
    public static function gettrace_1014() {
        if (false) {
            yield;
        }
        $v1015 = 1;
        return $v1015;
    }
    public static function gettraceasstring() {
        $v1018 = 1;
        return $v1018;
    }
    public static function gettraceasstring_1020() {
        if (false) {
            yield;
        }
        $v1021 = 1;
        return $v1021;
    }
}
#[\AllowDynamicProperties]
class R13False_1023 {
    public function getcode() {
        $v1025 = 1;
        return $v1025;
    }
    public function getcode_1027() {
        if (false) {
            yield;
        }
        $v1028 = 1;
        return $v1028;
    }
    public function getfile() {
        $v1031 = 1;
        return $v1031;
    }
    public function getfile_1033() {
        if (false) {
            yield;
        }
        $v1034 = 1;
        return $v1034;
    }
    public function getline() {
        $v1037 = 1;
        return $v1037;
    }
    public function getline_1039() {
        if (false) {
            yield;
        }
        $v1040 = 1;
        return $v1040;
    }
    public function getmessage() {
        $v1043 = 1;
        return $v1043;
    }
    public function getmessage_1045() {
        if (false) {
            yield;
        }
        $v1046 = 1;
        return $v1046;
    }
    public function getprevious() {
        $v1049 = 1;
        return $v1049;
    }
    public function getprevious_1051() {
        if (false) {
            yield;
        }
        $v1052 = 1;
        return $v1052;
    }
    public function gettrace() {
        $v1055 = 1;
        return $v1055;
    }
    public function gettrace_1057() {
        if (false) {
            yield;
        }
        $v1058 = 1;
        return $v1058;
    }
    public function gettraceasstring() {
        $v1061 = 1;
        return $v1061;
    }
    public function gettraceasstring_1063() {
        if (false) {
            yield;
        }
        $v1064 = 1;
        return $v1064;
    }
}
#[\AllowDynamicProperties]
class R13True_1066 {
    public static function getcode() {
        $v1068 = 1;
        return $v1068;
    }
    public static function getcode_1070() {
        if (false) {
            yield;
        }
        $v1071 = 1;
        return $v1071;
    }
    public static function getfile() {
        $v1074 = 1;
        return $v1074;
    }
    public static function getfile_1076() {
        if (false) {
            yield;
        }
        $v1077 = 1;
        return $v1077;
    }
    public static function getline() {
        $v1080 = 1;
        return $v1080;
    }
    public static function getline_1082() {
        if (false) {
            yield;
        }
        $v1083 = 1;
        return $v1083;
    }
    public static function getmessage() {
        $v1086 = 1;
        return $v1086;
    }
    public static function getmessage_1088() {
        if (false) {
            yield;
        }
        $v1089 = 1;
        return $v1089;
    }
    public static function getprevious() {
        $v1092 = 1;
        return $v1092;
    }
    public static function getprevious_1094() {
        if (false) {
            yield;
        }
        $v1095 = 1;
        return $v1095;
    }
    public static function gettrace() {
        $v1098 = 1;
        return $v1098;
    }
    public static function gettrace_1100() {
        if (false) {
            yield;
        }
        $v1101 = 1;
        return $v1101;
    }
    public static function gettraceasstring() {
        $v1104 = 1;
        return $v1104;
    }
    public static function gettraceasstring_1106() {
        if (false) {
            yield;
        }
        $v1107 = 1;
        return $v1107;
    }
}
#[\AllowDynamicProperties]
class R14False_1109 {
    public function __sleep() {
        $v1111 = 1;
        return $v1111;
    }
    public function __sleep_1113() {
        if (false) {
            yield;
        }
        $v1114 = 1;
        return $v1114;
    }
    public function __wakeup() {
        $v1117 = 1;
        return $v1117;
    }
    public function __wakeup_1119() {
        if (false) {
            yield;
        }
        $v1120 = 1;
        return $v1120;
    }
}
#[\AllowDynamicProperties]
class R14True_1122 {
    public static function __sleep_1123() {
        $v1124 = 1;
        return $v1124;
    }
    public static function __sleep_1126() {
        if (false) {
            yield;
        }
        $v1127 = 1;
        return $v1127;
    }
    public static function __wakeup_1129() {
        $v1130 = 1;
        return $v1130;
    }
    public static function __wakeup_1132() {
        if (false) {
            yield;
        }
        $v1133 = 1;
        return $v1133;
    }
}
#[\AllowDynamicProperties]
class R15False_1135 {
    public function __sleep() {
        $v1137 = 1;
        return $v1137;
    }
    public function __sleep_1139() {
        if (false) {
            yield;
        }
        $v1140 = 1;
        return $v1140;
    }
    public function __wakeup() {
        $v1143 = 1;
        return $v1143;
    }
    public function __wakeup_1145() {
        if (false) {
            yield;
        }
        $v1146 = 1;
        return $v1146;
    }
    public function after() {
        $v1149 = 1;
        return $v1149;
    }
    public function after_1151() {
        if (false) {
            yield;
        }
        $v1152 = 1;
        return $v1152;
    }
    public function before() {
        $v1155 = 1;
        return $v1155;
    }
    public function before_1157() {
        if (false) {
            yield;
        }
        $v1158 = 1;
        return $v1158;
    }
    public function remove() {
        $v1161 = 1;
        return $v1161;
    }
    public function remove_1163() {
        if (false) {
            yield;
        }
        $v1164 = 1;
        return $v1164;
    }
    public function replacewith() {
        $v1167 = 1;
        return $v1167;
    }
    public function replacewith_1169() {
        if (false) {
            yield;
        }
        $v1170 = 1;
        return $v1170;
    }
}
#[\AllowDynamicProperties]
class R15True_1172 {
    public static function __sleep_1173() {
        $v1174 = 1;
        return $v1174;
    }
    public static function __sleep_1176() {
        if (false) {
            yield;
        }
        $v1177 = 1;
        return $v1177;
    }
    public static function __wakeup_1179() {
        $v1180 = 1;
        return $v1180;
    }
    public static function __wakeup_1182() {
        if (false) {
            yield;
        }
        $v1183 = 1;
        return $v1183;
    }
    public static function after() {
        $v1186 = 1;
        return $v1186;
    }
    public static function after_1188() {
        if (false) {
            yield;
        }
        $v1189 = 1;
        return $v1189;
    }
    public static function before() {
        $v1192 = 1;
        return $v1192;
    }
    public static function before_1194() {
        if (false) {
            yield;
        }
        $v1195 = 1;
        return $v1195;
    }
    public static function remove() {
        $v1198 = 1;
        return $v1198;
    }
    public static function remove_1200() {
        if (false) {
            yield;
        }
        $v1201 = 1;
        return $v1201;
    }
    public static function replacewith() {
        $v1204 = 1;
        return $v1204;
    }
    public static function replacewith_1206() {
        if (false) {
            yield;
        }
        $v1207 = 1;
        return $v1207;
    }
}
#[\AllowDynamicProperties]
class R16False_1209 {
    public function __sleep() {
        $v1211 = 1;
        return $v1211;
    }
    public function __sleep_1213() {
        if (false) {
            yield;
        }
        $v1214 = 1;
        return $v1214;
    }
    public function __wakeup() {
        $v1217 = 1;
        return $v1217;
    }
    public function __wakeup_1219() {
        if (false) {
            yield;
        }
        $v1220 = 1;
        return $v1220;
    }
    public function after() {
        $v1223 = 1;
        return $v1223;
    }
    public function after_1225() {
        if (false) {
            yield;
        }
        $v1226 = 1;
        return $v1226;
    }
    public function before() {
        $v1229 = 1;
        return $v1229;
    }
    public function before_1231() {
        if (false) {
            yield;
        }
        $v1232 = 1;
        return $v1232;
    }
    public function remove() {
        $v1235 = 1;
        return $v1235;
    }
    public function remove_1237() {
        if (false) {
            yield;
        }
        $v1238 = 1;
        return $v1238;
    }
    public function replacewith() {
        $v1241 = 1;
        return $v1241;
    }
    public function replacewith_1243() {
        if (false) {
            yield;
        }
        $v1244 = 1;
        return $v1244;
    }
}
#[\AllowDynamicProperties]
class R16True_1246 {
    public static function __sleep_1247() {
        $v1248 = 1;
        return $v1248;
    }
    public static function __sleep_1250() {
        if (false) {
            yield;
        }
        $v1251 = 1;
        return $v1251;
    }
    public static function __wakeup_1253() {
        $v1254 = 1;
        return $v1254;
    }
    public static function __wakeup_1256() {
        if (false) {
            yield;
        }
        $v1257 = 1;
        return $v1257;
    }
    public static function after() {
        $v1260 = 1;
        return $v1260;
    }
    public static function after_1262() {
        if (false) {
            yield;
        }
        $v1263 = 1;
        return $v1263;
    }
    public static function before() {
        $v1266 = 1;
        return $v1266;
    }
    public static function before_1268() {
        if (false) {
            yield;
        }
        $v1269 = 1;
        return $v1269;
    }
    public static function remove() {
        $v1272 = 1;
        return $v1272;
    }
    public static function remove_1274() {
        if (false) {
            yield;
        }
        $v1275 = 1;
        return $v1275;
    }
    public static function replacewith() {
        $v1278 = 1;
        return $v1278;
    }
    public static function replacewith_1280() {
        if (false) {
            yield;
        }
        $v1281 = 1;
        return $v1281;
    }
}
#[\AllowDynamicProperties]
class R17False_1283 {
    public function __sleep() {
        $v1285 = 1;
        return $v1285;
    }
    public function __sleep_1287() {
        if (false) {
            yield;
        }
        $v1288 = 1;
        return $v1288;
    }
    public function __wakeup() {
        $v1291 = 1;
        return $v1291;
    }
    public function __wakeup_1293() {
        if (false) {
            yield;
        }
        $v1294 = 1;
        return $v1294;
    }
    public function after() {
        $v1297 = 1;
        return $v1297;
    }
    public function after_1299() {
        if (false) {
            yield;
        }
        $v1300 = 1;
        return $v1300;
    }
    public function before() {
        $v1303 = 1;
        return $v1303;
    }
    public function before_1305() {
        if (false) {
            yield;
        }
        $v1306 = 1;
        return $v1306;
    }
    public function remove() {
        $v1309 = 1;
        return $v1309;
    }
    public function remove_1311() {
        if (false) {
            yield;
        }
        $v1312 = 1;
        return $v1312;
    }
    public function replacewith() {
        $v1315 = 1;
        return $v1315;
    }
    public function replacewith_1317() {
        if (false) {
            yield;
        }
        $v1318 = 1;
        return $v1318;
    }
}
#[\AllowDynamicProperties]
class R17True_1320 {
    public static function __sleep_1321() {
        $v1322 = 1;
        return $v1322;
    }
    public static function __sleep_1324() {
        if (false) {
            yield;
        }
        $v1325 = 1;
        return $v1325;
    }
    public static function __wakeup_1327() {
        $v1328 = 1;
        return $v1328;
    }
    public static function __wakeup_1330() {
        if (false) {
            yield;
        }
        $v1331 = 1;
        return $v1331;
    }
    public static function after() {
        $v1334 = 1;
        return $v1334;
    }
    public static function after_1336() {
        if (false) {
            yield;
        }
        $v1337 = 1;
        return $v1337;
    }
    public static function before() {
        $v1340 = 1;
        return $v1340;
    }
    public static function before_1342() {
        if (false) {
            yield;
        }
        $v1343 = 1;
        return $v1343;
    }
    public static function remove() {
        $v1346 = 1;
        return $v1346;
    }
    public static function remove_1348() {
        if (false) {
            yield;
        }
        $v1349 = 1;
        return $v1349;
    }
    public static function replacewith() {
        $v1352 = 1;
        return $v1352;
    }
    public static function replacewith_1354() {
        if (false) {
            yield;
        }
        $v1355 = 1;
        return $v1355;
    }
}
#[\AllowDynamicProperties]
class R18False_1357 {
    public function __sleep() {
        $v1359 = 1;
        return $v1359;
    }
    public function __sleep_1361() {
        if (false) {
            yield;
        }
        $v1362 = 1;
        return $v1362;
    }
    public function __wakeup() {
        $v1365 = 1;
        return $v1365;
    }
    public function __wakeup_1367() {
        if (false) {
            yield;
        }
        $v1368 = 1;
        return $v1368;
    }
    public function append() {
        $v1371 = 1;
        return $v1371;
    }
    public function append_1373() {
        if (false) {
            yield;
        }
        $v1374 = 1;
        return $v1374;
    }
    public function prepend() {
        $v1377 = 1;
        return $v1377;
    }
    public function prepend_1379() {
        if (false) {
            yield;
        }
        $v1380 = 1;
        return $v1380;
    }
}
#[\AllowDynamicProperties]
class R18True_1382 {
    public static function __sleep_1383() {
        $v1384 = 1;
        return $v1384;
    }
    public static function __sleep_1386() {
        if (false) {
            yield;
        }
        $v1387 = 1;
        return $v1387;
    }
    public static function __wakeup_1389() {
        $v1390 = 1;
        return $v1390;
    }
    public static function __wakeup_1392() {
        if (false) {
            yield;
        }
        $v1393 = 1;
        return $v1393;
    }
    public static function append() {
        $v1396 = 1;
        return $v1396;
    }
    public static function append_1398() {
        if (false) {
            yield;
        }
        $v1399 = 1;
        return $v1399;
    }
    public static function prepend() {
        $v1402 = 1;
        return $v1402;
    }
    public static function prepend_1404() {
        if (false) {
            yield;
        }
        $v1405 = 1;
        return $v1405;
    }
}
#[\AllowDynamicProperties]
class R19False_1407 {
    public function __sleep() {
        $v1409 = 1;
        return $v1409;
    }
    public function __sleep_1411() {
        if (false) {
            yield;
        }
        $v1412 = 1;
        return $v1412;
    }
    public function __wakeup() {
        $v1415 = 1;
        return $v1415;
    }
    public function __wakeup_1417() {
        if (false) {
            yield;
        }
        $v1418 = 1;
        return $v1418;
    }
    public function append() {
        $v1421 = 1;
        return $v1421;
    }
    public function append_1423() {
        if (false) {
            yield;
        }
        $v1424 = 1;
        return $v1424;
    }
    public function prepend() {
        $v1427 = 1;
        return $v1427;
    }
    public function prepend_1429() {
        if (false) {
            yield;
        }
        $v1430 = 1;
        return $v1430;
    }
}
#[\AllowDynamicProperties]
class R19True_1432 {
    public static function __sleep_1433() {
        $v1434 = 1;
        return $v1434;
    }
    public static function __sleep_1436() {
        if (false) {
            yield;
        }
        $v1437 = 1;
        return $v1437;
    }
    public static function __wakeup_1439() {
        $v1440 = 1;
        return $v1440;
    }
    public static function __wakeup_1442() {
        if (false) {
            yield;
        }
        $v1443 = 1;
        return $v1443;
    }
    public static function append() {
        $v1446 = 1;
        return $v1446;
    }
    public static function append_1448() {
        if (false) {
            yield;
        }
        $v1449 = 1;
        return $v1449;
    }
    public static function prepend() {
        $v1452 = 1;
        return $v1452;
    }
    public static function prepend_1454() {
        if (false) {
            yield;
        }
        $v1455 = 1;
        return $v1455;
    }
}
#[\AllowDynamicProperties]
class R20False_1457 {
    public function __sleep() {
        $v1459 = 1;
        return $v1459;
    }
    public function __sleep_1461() {
        if (false) {
            yield;
        }
        $v1462 = 1;
        return $v1462;
    }
    public function __wakeup() {
        $v1465 = 1;
        return $v1465;
    }
    public function __wakeup_1467() {
        if (false) {
            yield;
        }
        $v1468 = 1;
        return $v1468;
    }
}
#[\AllowDynamicProperties]
class R20True_1470 {
    public static function __sleep_1471() {
        $v1472 = 1;
        return $v1472;
    }
    public static function __sleep_1474() {
        if (false) {
            yield;
        }
        $v1475 = 1;
        return $v1475;
    }
    public static function __wakeup_1477() {
        $v1478 = 1;
        return $v1478;
    }
    public static function __wakeup_1480() {
        if (false) {
            yield;
        }
        $v1481 = 1;
        return $v1481;
    }
}
#[\AllowDynamicProperties]
class R21False_1483 {
    public function __sleep() {
        $v1485 = 1;
        return $v1485;
    }
    public function __sleep_1487() {
        if (false) {
            yield;
        }
        $v1488 = 1;
        return $v1488;
    }
    public function __wakeup() {
        $v1491 = 1;
        return $v1491;
    }
    public function __wakeup_1493() {
        if (false) {
            yield;
        }
        $v1494 = 1;
        return $v1494;
    }
    public function after() {
        $v1497 = 1;
        return $v1497;
    }
    public function after_1499() {
        if (false) {
            yield;
        }
        $v1500 = 1;
        return $v1500;
    }
    public function append() {
        $v1503 = 1;
        return $v1503;
    }
    public function append_1505() {
        if (false) {
            yield;
        }
        $v1506 = 1;
        return $v1506;
    }
    public function before() {
        $v1509 = 1;
        return $v1509;
    }
    public function before_1511() {
        if (false) {
            yield;
        }
        $v1512 = 1;
        return $v1512;
    }
    public function prepend() {
        $v1515 = 1;
        return $v1515;
    }
    public function prepend_1517() {
        if (false) {
            yield;
        }
        $v1518 = 1;
        return $v1518;
    }
    public function remove() {
        $v1521 = 1;
        return $v1521;
    }
    public function remove_1523() {
        if (false) {
            yield;
        }
        $v1524 = 1;
        return $v1524;
    }
    public function replacewith() {
        $v1527 = 1;
        return $v1527;
    }
    public function replacewith_1529() {
        if (false) {
            yield;
        }
        $v1530 = 1;
        return $v1530;
    }
}
#[\AllowDynamicProperties]
class R21True_1532 {
    public static function __sleep_1533() {
        $v1534 = 1;
        return $v1534;
    }
    public static function __sleep_1536() {
        if (false) {
            yield;
        }
        $v1537 = 1;
        return $v1537;
    }
    public static function __wakeup_1539() {
        $v1540 = 1;
        return $v1540;
    }
    public static function __wakeup_1542() {
        if (false) {
            yield;
        }
        $v1543 = 1;
        return $v1543;
    }
    public static function after() {
        $v1546 = 1;
        return $v1546;
    }
    public static function after_1548() {
        if (false) {
            yield;
        }
        $v1549 = 1;
        return $v1549;
    }
    public static function append() {
        $v1552 = 1;
        return $v1552;
    }
    public static function append_1554() {
        if (false) {
            yield;
        }
        $v1555 = 1;
        return $v1555;
    }
    public static function before() {
        $v1558 = 1;
        return $v1558;
    }
    public static function before_1560() {
        if (false) {
            yield;
        }
        $v1561 = 1;
        return $v1561;
    }
    public static function prepend() {
        $v1564 = 1;
        return $v1564;
    }
    public static function prepend_1566() {
        if (false) {
            yield;
        }
        $v1567 = 1;
        return $v1567;
    }
    public static function remove() {
        $v1570 = 1;
        return $v1570;
    }
    public static function remove_1572() {
        if (false) {
            yield;
        }
        $v1573 = 1;
        return $v1573;
    }
    public static function replacewith() {
        $v1576 = 1;
        return $v1576;
    }
    public static function replacewith_1578() {
        if (false) {
            yield;
        }
        $v1579 = 1;
        return $v1579;
    }
}
#[\AllowDynamicProperties]
class R22False_1581 {
    public function __sleep() {
        $v1583 = 1;
        return $v1583;
    }
    public function __sleep_1585() {
        if (false) {
            yield;
        }
        $v1586 = 1;
        return $v1586;
    }
    public function __wakeup() {
        $v1589 = 1;
        return $v1589;
    }
    public function __wakeup_1591() {
        if (false) {
            yield;
        }
        $v1592 = 1;
        return $v1592;
    }
}
#[\AllowDynamicProperties]
class R22True_1594 {
    public static function __sleep_1595() {
        $v1596 = 1;
        return $v1596;
    }
    public static function __sleep_1598() {
        if (false) {
            yield;
        }
        $v1599 = 1;
        return $v1599;
    }
    public static function __wakeup_1601() {
        $v1602 = 1;
        return $v1602;
    }
    public static function __wakeup_1604() {
        if (false) {
            yield;
        }
        $v1605 = 1;
        return $v1605;
    }
}
#[\AllowDynamicProperties]
class R23False_1607 {
    public function __sleep() {
        $v1609 = 1;
        return $v1609;
    }
    public function __sleep_1611() {
        if (false) {
            yield;
        }
        $v1612 = 1;
        return $v1612;
    }
    public function __wakeup() {
        $v1615 = 1;
        return $v1615;
    }
    public function __wakeup_1617() {
        if (false) {
            yield;
        }
        $v1618 = 1;
        return $v1618;
    }
}
#[\AllowDynamicProperties]
class R23True_1620 {
    public static function __sleep_1621() {
        $v1622 = 1;
        return $v1622;
    }
    public static function __sleep_1624() {
        if (false) {
            yield;
        }
        $v1625 = 1;
        return $v1625;
    }
    public static function __wakeup_1627() {
        $v1628 = 1;
        return $v1628;
    }
    public static function __wakeup_1630() {
        if (false) {
            yield;
        }
        $v1631 = 1;
        return $v1631;
    }
}
#[\AllowDynamicProperties]
class R24False_1633 {
    public function getiterator() {
        $v1635 = 1;
        return $v1635;
    }
    public function getiterator_1637() {
        if (false) {
            yield;
        }
        $v1638 = 1;
        return $v1638;
    }
}
#[\AllowDynamicProperties]
class R24True_1640 {
    public static function getiterator() {
        $v1642 = 1;
        return $v1642;
    }
    public static function getiterator_1644() {
        if (false) {
            yield;
        }
        $v1645 = 1;
        return $v1645;
    }
}
#[\AllowDynamicProperties]
class R25False_1647 {
    public function __sleep() {
        $v1649 = 1;
        return $v1649;
    }
    public function __sleep_1651() {
        if (false) {
            yield;
        }
        $v1652 = 1;
        return $v1652;
    }
    public function __wakeup() {
        $v1655 = 1;
        return $v1655;
    }
    public function __wakeup_1657() {
        if (false) {
            yield;
        }
        $v1658 = 1;
        return $v1658;
    }
}
#[\AllowDynamicProperties]
class R25True_1660 {
    public static function __sleep_1661() {
        $v1662 = 1;
        return $v1662;
    }
    public static function __sleep_1664() {
        if (false) {
            yield;
        }
        $v1665 = 1;
        return $v1665;
    }
    public static function __wakeup_1667() {
        $v1668 = 1;
        return $v1668;
    }
    public static function __wakeup_1670() {
        if (false) {
            yield;
        }
        $v1671 = 1;
        return $v1671;
    }
}
#[\AllowDynamicProperties]
class R26False_1673 {
    public function __sleep() {
        $v1675 = 1;
        return $v1675;
    }
    public function __sleep_1677() {
        if (false) {
            yield;
        }
        $v1678 = 1;
        return $v1678;
    }
    public function __wakeup() {
        $v1681 = 1;
        return $v1681;
    }
    public function __wakeup_1683() {
        if (false) {
            yield;
        }
        $v1684 = 1;
        return $v1684;
    }
}
#[\AllowDynamicProperties]
class R26True_1686 {
    public static function __sleep_1687() {
        $v1688 = 1;
        return $v1688;
    }
    public static function __sleep_1690() {
        if (false) {
            yield;
        }
        $v1691 = 1;
        return $v1691;
    }
    public static function __wakeup_1693() {
        $v1694 = 1;
        return $v1694;
    }
    public static function __wakeup_1696() {
        if (false) {
            yield;
        }
        $v1697 = 1;
        return $v1697;
    }
}
#[\AllowDynamicProperties]
class R27False_1699 {
    public function getiterator() {
        $v1701 = 1;
        return $v1701;
    }
    public function getiterator_1703() {
        if (false) {
            yield;
        }
        $v1704 = 1;
        return $v1704;
    }
}
#[\AllowDynamicProperties]
class R27True_1706 {
    public static function getiterator() {
        $v1708 = 1;
        return $v1708;
    }
    public static function getiterator_1710() {
        if (false) {
            yield;
        }
        $v1711 = 1;
        return $v1711;
    }
}
#[\AllowDynamicProperties]
class R28False_1713 {
    public function __sleep() {
        $v1715 = 1;
        return $v1715;
    }
    public function __sleep_1717() {
        if (false) {
            yield;
        }
        $v1718 = 1;
        return $v1718;
    }
    public function __wakeup() {
        $v1721 = 1;
        return $v1721;
    }
    public function __wakeup_1723() {
        if (false) {
            yield;
        }
        $v1724 = 1;
        return $v1724;
    }
}
#[\AllowDynamicProperties]
class R28True_1726 {
    public static function __sleep_1727() {
        $v1728 = 1;
        return $v1728;
    }
    public static function __sleep_1730() {
        if (false) {
            yield;
        }
        $v1731 = 1;
        return $v1731;
    }
    public static function __wakeup_1733() {
        $v1734 = 1;
        return $v1734;
    }
    public static function __wakeup_1736() {
        if (false) {
            yield;
        }
        $v1737 = 1;
        return $v1737;
    }
}
#[\AllowDynamicProperties]
class R29False_1739 {
    public function __sleep() {
        $v1741 = 1;
        return $v1741;
    }
    public function __sleep_1743() {
        if (false) {
            yield;
        }
        $v1744 = 1;
        return $v1744;
    }
    public function __wakeup() {
        $v1747 = 1;
        return $v1747;
    }
    public function __wakeup_1749() {
        if (false) {
            yield;
        }
        $v1750 = 1;
        return $v1750;
    }
}
#[\AllowDynamicProperties]
class R29True_1752 {
    public static function __sleep_1753() {
        $v1754 = 1;
        return $v1754;
    }
    public static function __sleep_1756() {
        if (false) {
            yield;
        }
        $v1757 = 1;
        return $v1757;
    }
    public static function __wakeup_1759() {
        $v1760 = 1;
        return $v1760;
    }
    public static function __wakeup_1762() {
        if (false) {
            yield;
        }
        $v1763 = 1;
        return $v1763;
    }
}
#[\AllowDynamicProperties]
class R30False_1765 {
    public function __sleep() {
        $v1767 = 1;
        return $v1767;
    }
    public function __sleep_1769() {
        if (false) {
            yield;
        }
        $v1770 = 1;
        return $v1770;
    }
    public function __wakeup() {
        $v1773 = 1;
        return $v1773;
    }
    public function __wakeup_1775() {
        if (false) {
            yield;
        }
        $v1776 = 1;
        return $v1776;
    }
    public function after() {
        $v1779 = 1;
        return $v1779;
    }
    public function after_1781() {
        if (false) {
            yield;
        }
        $v1782 = 1;
        return $v1782;
    }
    public function before() {
        $v1785 = 1;
        return $v1785;
    }
    public function before_1787() {
        if (false) {
            yield;
        }
        $v1788 = 1;
        return $v1788;
    }
    public function remove() {
        $v1791 = 1;
        return $v1791;
    }
    public function remove_1793() {
        if (false) {
            yield;
        }
        $v1794 = 1;
        return $v1794;
    }
    public function replacewith() {
        $v1797 = 1;
        return $v1797;
    }
    public function replacewith_1799() {
        if (false) {
            yield;
        }
        $v1800 = 1;
        return $v1800;
    }
}
#[\AllowDynamicProperties]
class R30True_1802 {
    public static function __sleep_1803() {
        $v1804 = 1;
        return $v1804;
    }
    public static function __sleep_1806() {
        if (false) {
            yield;
        }
        $v1807 = 1;
        return $v1807;
    }
    public static function __wakeup_1809() {
        $v1810 = 1;
        return $v1810;
    }
    public static function __wakeup_1812() {
        if (false) {
            yield;
        }
        $v1813 = 1;
        return $v1813;
    }
    public static function after() {
        $v1816 = 1;
        return $v1816;
    }
    public static function after_1818() {
        if (false) {
            yield;
        }
        $v1819 = 1;
        return $v1819;
    }
    public static function before() {
        $v1822 = 1;
        return $v1822;
    }
    public static function before_1824() {
        if (false) {
            yield;
        }
        $v1825 = 1;
        return $v1825;
    }
    public static function remove() {
        $v1828 = 1;
        return $v1828;
    }
    public static function remove_1830() {
        if (false) {
            yield;
        }
        $v1831 = 1;
        return $v1831;
    }
    public static function replacewith() {
        $v1834 = 1;
        return $v1834;
    }
    public static function replacewith_1836() {
        if (false) {
            yield;
        }
        $v1837 = 1;
        return $v1837;
    }
}
#[\AllowDynamicProperties]
class R31False_1839 {
    public function getcode() {
        $v1841 = 1;
        return $v1841;
    }
    public function getcode_1843() {
        if (false) {
            yield;
        }
        $v1844 = 1;
        return $v1844;
    }
    public function getfile() {
        $v1847 = 1;
        return $v1847;
    }
    public function getfile_1849() {
        if (false) {
            yield;
        }
        $v1850 = 1;
        return $v1850;
    }
    public function getline() {
        $v1853 = 1;
        return $v1853;
    }
    public function getline_1855() {
        if (false) {
            yield;
        }
        $v1856 = 1;
        return $v1856;
    }
    public function getmessage() {
        $v1859 = 1;
        return $v1859;
    }
    public function getmessage_1861() {
        if (false) {
            yield;
        }
        $v1862 = 1;
        return $v1862;
    }
    public function getprevious() {
        $v1865 = 1;
        return $v1865;
    }
    public function getprevious_1867() {
        if (false) {
            yield;
        }
        $v1868 = 1;
        return $v1868;
    }
    public function gettrace() {
        $v1871 = 1;
        return $v1871;
    }
    public function gettrace_1873() {
        if (false) {
            yield;
        }
        $v1874 = 1;
        return $v1874;
    }
    public function gettraceasstring() {
        $v1877 = 1;
        return $v1877;
    }
    public function gettraceasstring_1879() {
        if (false) {
            yield;
        }
        $v1880 = 1;
        return $v1880;
    }
}
#[\AllowDynamicProperties]
class R31True_1882 {
    public static function getcode() {
        $v1884 = 1;
        return $v1884;
    }
    public static function getcode_1886() {
        if (false) {
            yield;
        }
        $v1887 = 1;
        return $v1887;
    }
    public static function getfile() {
        $v1890 = 1;
        return $v1890;
    }
    public static function getfile_1892() {
        if (false) {
            yield;
        }
        $v1893 = 1;
        return $v1893;
    }
    public static function getline() {
        $v1896 = 1;
        return $v1896;
    }
    public static function getline_1898() {
        if (false) {
            yield;
        }
        $v1899 = 1;
        return $v1899;
    }
    public static function getmessage() {
        $v1902 = 1;
        return $v1902;
    }
    public static function getmessage_1904() {
        if (false) {
            yield;
        }
        $v1905 = 1;
        return $v1905;
    }
    public static function getprevious() {
        $v1908 = 1;
        return $v1908;
    }
    public static function getprevious_1910() {
        if (false) {
            yield;
        }
        $v1911 = 1;
        return $v1911;
    }
    public static function gettrace() {
        $v1914 = 1;
        return $v1914;
    }
    public static function gettrace_1916() {
        if (false) {
            yield;
        }
        $v1917 = 1;
        return $v1917;
    }
    public static function gettraceasstring() {
        $v1920 = 1;
        return $v1920;
    }
    public static function gettraceasstring_1922() {
        if (false) {
            yield;
        }
        $v1923 = 1;
        return $v1923;
    }
}
#[\AllowDynamicProperties]
class R32False_1925 {
    public function getcode() {
        $v1927 = 1;
        return $v1927;
    }
    public function getcode_1929() {
        if (false) {
            yield;
        }
        $v1930 = 1;
        return $v1930;
    }
    public function getfile() {
        $v1933 = 1;
        return $v1933;
    }
    public function getfile_1935() {
        if (false) {
            yield;
        }
        $v1936 = 1;
        return $v1936;
    }
    public function getline() {
        $v1939 = 1;
        return $v1939;
    }
    public function getline_1941() {
        if (false) {
            yield;
        }
        $v1942 = 1;
        return $v1942;
    }
    public function getmessage() {
        $v1945 = 1;
        return $v1945;
    }
    public function getmessage_1947() {
        if (false) {
            yield;
        }
        $v1948 = 1;
        return $v1948;
    }
    public function getprevious() {
        $v1951 = 1;
        return $v1951;
    }
    public function getprevious_1953() {
        if (false) {
            yield;
        }
        $v1954 = 1;
        return $v1954;
    }
    public function getseverity() {
        $v1957 = 1;
        return $v1957;
    }
    public function getseverity_1959() {
        if (false) {
            yield;
        }
        $v1960 = 1;
        return $v1960;
    }
    public function gettrace() {
        $v1963 = 1;
        return $v1963;
    }
    public function gettrace_1965() {
        if (false) {
            yield;
        }
        $v1966 = 1;
        return $v1966;
    }
    public function gettraceasstring() {
        $v1969 = 1;
        return $v1969;
    }
    public function gettraceasstring_1971() {
        if (false) {
            yield;
        }
        $v1972 = 1;
        return $v1972;
    }
}
#[\AllowDynamicProperties]
class R32True_1974 {
    public static function getcode() {
        $v1976 = 1;
        return $v1976;
    }
    public static function getcode_1978() {
        if (false) {
            yield;
        }
        $v1979 = 1;
        return $v1979;
    }
    public static function getfile() {
        $v1982 = 1;
        return $v1982;
    }
    public static function getfile_1984() {
        if (false) {
            yield;
        }
        $v1985 = 1;
        return $v1985;
    }
    public static function getline() {
        $v1988 = 1;
        return $v1988;
    }
    public static function getline_1990() {
        if (false) {
            yield;
        }
        $v1991 = 1;
        return $v1991;
    }
    public static function getmessage() {
        $v1994 = 1;
        return $v1994;
    }
    public static function getmessage_1996() {
        if (false) {
            yield;
        }
        $v1997 = 1;
        return $v1997;
    }
    public static function getprevious() {
        $v2000 = 1;
        return $v2000;
    }
    public static function getprevious_2002() {
        if (false) {
            yield;
        }
        $v2003 = 1;
        return $v2003;
    }
    public static function getseverity() {
        $v2006 = 1;
        return $v2006;
    }
    public static function getseverity_2008() {
        if (false) {
            yield;
        }
        $v2009 = 1;
        return $v2009;
    }
    public static function gettrace() {
        $v2012 = 1;
        return $v2012;
    }
    public static function gettrace_2014() {
        if (false) {
            yield;
        }
        $v2015 = 1;
        return $v2015;
    }
    public static function gettraceasstring() {
        $v2018 = 1;
        return $v2018;
    }
    public static function gettraceasstring_2020() {
        if (false) {
            yield;
        }
        $v2021 = 1;
        return $v2021;
    }
}
#[\AllowDynamicProperties]
class R33False_2023 {
    public function getcode() {
        $v2025 = 1;
        return $v2025;
    }
    public function getcode_2027() {
        if (false) {
            yield;
        }
        $v2028 = 1;
        return $v2028;
    }
    public function getfile() {
        $v2031 = 1;
        return $v2031;
    }
    public function getfile_2033() {
        if (false) {
            yield;
        }
        $v2034 = 1;
        return $v2034;
    }
    public function getline() {
        $v2037 = 1;
        return $v2037;
    }
    public function getline_2039() {
        if (false) {
            yield;
        }
        $v2040 = 1;
        return $v2040;
    }
    public function getmessage() {
        $v2043 = 1;
        return $v2043;
    }
    public function getmessage_2045() {
        if (false) {
            yield;
        }
        $v2046 = 1;
        return $v2046;
    }
    public function getprevious() {
        $v2049 = 1;
        return $v2049;
    }
    public function getprevious_2051() {
        if (false) {
            yield;
        }
        $v2052 = 1;
        return $v2052;
    }
    public function gettrace() {
        $v2055 = 1;
        return $v2055;
    }
    public function gettrace_2057() {
        if (false) {
            yield;
        }
        $v2058 = 1;
        return $v2058;
    }
    public function gettraceasstring() {
        $v2061 = 1;
        return $v2061;
    }
    public function gettraceasstring_2063() {
        if (false) {
            yield;
        }
        $v2064 = 1;
        return $v2064;
    }
}
#[\AllowDynamicProperties]
class R33True_2066 {
    public static function getcode() {
        $v2068 = 1;
        return $v2068;
    }
    public static function getcode_2070() {
        if (false) {
            yield;
        }
        $v2071 = 1;
        return $v2071;
    }
    public static function getfile() {
        $v2074 = 1;
        return $v2074;
    }
    public static function getfile_2076() {
        if (false) {
            yield;
        }
        $v2077 = 1;
        return $v2077;
    }
    public static function getline() {
        $v2080 = 1;
        return $v2080;
    }
    public static function getline_2082() {
        if (false) {
            yield;
        }
        $v2083 = 1;
        return $v2083;
    }
    public static function getmessage() {
        $v2086 = 1;
        return $v2086;
    }
    public static function getmessage_2088() {
        if (false) {
            yield;
        }
        $v2089 = 1;
        return $v2089;
    }
    public static function getprevious() {
        $v2092 = 1;
        return $v2092;
    }
    public static function getprevious_2094() {
        if (false) {
            yield;
        }
        $v2095 = 1;
        return $v2095;
    }
    public static function gettrace() {
        $v2098 = 1;
        return $v2098;
    }
    public static function gettrace_2100() {
        if (false) {
            yield;
        }
        $v2101 = 1;
        return $v2101;
    }
    public static function gettraceasstring() {
        $v2104 = 1;
        return $v2104;
    }
    public static function gettraceasstring_2106() {
        if (false) {
            yield;
        }
        $v2107 = 1;
        return $v2107;
    }
}
#[\AllowDynamicProperties]
class R34False_2109 {
    public function getcode() {
        $v2111 = 1;
        return $v2111;
    }
    public function getcode_2113() {
        if (false) {
            yield;
        }
        $v2114 = 1;
        return $v2114;
    }
    public function getfile() {
        $v2117 = 1;
        return $v2117;
    }
    public function getfile_2119() {
        if (false) {
            yield;
        }
        $v2120 = 1;
        return $v2120;
    }
    public function getline() {
        $v2123 = 1;
        return $v2123;
    }
    public function getline_2125() {
        if (false) {
            yield;
        }
        $v2126 = 1;
        return $v2126;
    }
    public function getmessage() {
        $v2129 = 1;
        return $v2129;
    }
    public function getmessage_2131() {
        if (false) {
            yield;
        }
        $v2132 = 1;
        return $v2132;
    }
    public function getprevious() {
        $v2135 = 1;
        return $v2135;
    }
    public function getprevious_2137() {
        if (false) {
            yield;
        }
        $v2138 = 1;
        return $v2138;
    }
    public function gettrace() {
        $v2141 = 1;
        return $v2141;
    }
    public function gettrace_2143() {
        if (false) {
            yield;
        }
        $v2144 = 1;
        return $v2144;
    }
    public function gettraceasstring() {
        $v2147 = 1;
        return $v2147;
    }
    public function gettraceasstring_2149() {
        if (false) {
            yield;
        }
        $v2150 = 1;
        return $v2150;
    }
}
#[\AllowDynamicProperties]
class R34True_2152 {
    public static function getcode() {
        $v2154 = 1;
        return $v2154;
    }
    public static function getcode_2156() {
        if (false) {
            yield;
        }
        $v2157 = 1;
        return $v2157;
    }
    public static function getfile() {
        $v2160 = 1;
        return $v2160;
    }
    public static function getfile_2162() {
        if (false) {
            yield;
        }
        $v2163 = 1;
        return $v2163;
    }
    public static function getline() {
        $v2166 = 1;
        return $v2166;
    }
    public static function getline_2168() {
        if (false) {
            yield;
        }
        $v2169 = 1;
        return $v2169;
    }
    public static function getmessage() {
        $v2172 = 1;
        return $v2172;
    }
    public static function getmessage_2174() {
        if (false) {
            yield;
        }
        $v2175 = 1;
        return $v2175;
    }
    public static function getprevious() {
        $v2178 = 1;
        return $v2178;
    }
    public static function getprevious_2180() {
        if (false) {
            yield;
        }
        $v2181 = 1;
        return $v2181;
    }
    public static function gettrace() {
        $v2184 = 1;
        return $v2184;
    }
    public static function gettrace_2186() {
        if (false) {
            yield;
        }
        $v2187 = 1;
        return $v2187;
    }
    public static function gettraceasstring() {
        $v2190 = 1;
        return $v2190;
    }
    public static function gettraceasstring_2192() {
        if (false) {
            yield;
        }
        $v2193 = 1;
        return $v2193;
    }
}
#[\AllowDynamicProperties]
class R35False_2195 {
    public function getcode() {
        $v2197 = 1;
        return $v2197;
    }
    public function getcode_2199() {
        if (false) {
            yield;
        }
        $v2200 = 1;
        return $v2200;
    }
    public function getfile() {
        $v2203 = 1;
        return $v2203;
    }
    public function getfile_2205() {
        if (false) {
            yield;
        }
        $v2206 = 1;
        return $v2206;
    }
    public function getline() {
        $v2209 = 1;
        return $v2209;
    }
    public function getline_2211() {
        if (false) {
            yield;
        }
        $v2212 = 1;
        return $v2212;
    }
    public function getmessage() {
        $v2215 = 1;
        return $v2215;
    }
    public function getmessage_2217() {
        if (false) {
            yield;
        }
        $v2218 = 1;
        return $v2218;
    }
    public function getprevious() {
        $v2221 = 1;
        return $v2221;
    }
    public function getprevious_2223() {
        if (false) {
            yield;
        }
        $v2224 = 1;
        return $v2224;
    }
    public function gettrace() {
        $v2227 = 1;
        return $v2227;
    }
    public function gettrace_2229() {
        if (false) {
            yield;
        }
        $v2230 = 1;
        return $v2230;
    }
    public function gettraceasstring() {
        $v2233 = 1;
        return $v2233;
    }
    public function gettraceasstring_2235() {
        if (false) {
            yield;
        }
        $v2236 = 1;
        return $v2236;
    }
}
#[\AllowDynamicProperties]
class R35True_2238 {
    public static function getcode() {
        $v2240 = 1;
        return $v2240;
    }
    public static function getcode_2242() {
        if (false) {
            yield;
        }
        $v2243 = 1;
        return $v2243;
    }
    public static function getfile() {
        $v2246 = 1;
        return $v2246;
    }
    public static function getfile_2248() {
        if (false) {
            yield;
        }
        $v2249 = 1;
        return $v2249;
    }
    public static function getline() {
        $v2252 = 1;
        return $v2252;
    }
    public static function getline_2254() {
        if (false) {
            yield;
        }
        $v2255 = 1;
        return $v2255;
    }
    public static function getmessage() {
        $v2258 = 1;
        return $v2258;
    }
    public static function getmessage_2260() {
        if (false) {
            yield;
        }
        $v2261 = 1;
        return $v2261;
    }
    public static function getprevious() {
        $v2264 = 1;
        return $v2264;
    }
    public static function getprevious_2266() {
        if (false) {
            yield;
        }
        $v2267 = 1;
        return $v2267;
    }
    public static function gettrace() {
        $v2270 = 1;
        return $v2270;
    }
    public static function gettrace_2272() {
        if (false) {
            yield;
        }
        $v2273 = 1;
        return $v2273;
    }
    public static function gettraceasstring() {
        $v2276 = 1;
        return $v2276;
    }
    public static function gettraceasstring_2278() {
        if (false) {
            yield;
        }
        $v2279 = 1;
        return $v2279;
    }
}
#[\AllowDynamicProperties]
class R36False_2281 {
    public function getcode() {
        $v2283 = 1;
        return $v2283;
    }
    public function getcode_2285() {
        if (false) {
            yield;
        }
        $v2286 = 1;
        return $v2286;
    }
    public function getfile() {
        $v2289 = 1;
        return $v2289;
    }
    public function getfile_2291() {
        if (false) {
            yield;
        }
        $v2292 = 1;
        return $v2292;
    }
    public function getline() {
        $v2295 = 1;
        return $v2295;
    }
    public function getline_2297() {
        if (false) {
            yield;
        }
        $v2298 = 1;
        return $v2298;
    }
    public function getmessage() {
        $v2301 = 1;
        return $v2301;
    }
    public function getmessage_2303() {
        if (false) {
            yield;
        }
        $v2304 = 1;
        return $v2304;
    }
    public function getprevious() {
        $v2307 = 1;
        return $v2307;
    }
    public function getprevious_2309() {
        if (false) {
            yield;
        }
        $v2310 = 1;
        return $v2310;
    }
    public function gettrace() {
        $v2313 = 1;
        return $v2313;
    }
    public function gettrace_2315() {
        if (false) {
            yield;
        }
        $v2316 = 1;
        return $v2316;
    }
    public function gettraceasstring() {
        $v2319 = 1;
        return $v2319;
    }
    public function gettraceasstring_2321() {
        if (false) {
            yield;
        }
        $v2322 = 1;
        return $v2322;
    }
}
#[\AllowDynamicProperties]
class R36True_2324 {
    public static function getcode() {
        $v2326 = 1;
        return $v2326;
    }
    public static function getcode_2328() {
        if (false) {
            yield;
        }
        $v2329 = 1;
        return $v2329;
    }
    public static function getfile() {
        $v2332 = 1;
        return $v2332;
    }
    public static function getfile_2334() {
        if (false) {
            yield;
        }
        $v2335 = 1;
        return $v2335;
    }
    public static function getline() {
        $v2338 = 1;
        return $v2338;
    }
    public static function getline_2340() {
        if (false) {
            yield;
        }
        $v2341 = 1;
        return $v2341;
    }
    public static function getmessage() {
        $v2344 = 1;
        return $v2344;
    }
    public static function getmessage_2346() {
        if (false) {
            yield;
        }
        $v2347 = 1;
        return $v2347;
    }
    public static function getprevious() {
        $v2350 = 1;
        return $v2350;
    }
    public static function getprevious_2352() {
        if (false) {
            yield;
        }
        $v2353 = 1;
        return $v2353;
    }
    public static function gettrace() {
        $v2356 = 1;
        return $v2356;
    }
    public static function gettrace_2358() {
        if (false) {
            yield;
        }
        $v2359 = 1;
        return $v2359;
    }
    public static function gettraceasstring() {
        $v2362 = 1;
        return $v2362;
    }
    public static function gettraceasstring_2364() {
        if (false) {
            yield;
        }
        $v2365 = 1;
        return $v2365;
    }
}
#[\AllowDynamicProperties]
class R37False_2367 {
    public function getcode() {
        $v2369 = 1;
        return $v2369;
    }
    public function getcode_2371() {
        if (false) {
            yield;
        }
        $v2372 = 1;
        return $v2372;
    }
    public function getfile() {
        $v2375 = 1;
        return $v2375;
    }
    public function getfile_2377() {
        if (false) {
            yield;
        }
        $v2378 = 1;
        return $v2378;
    }
    public function getline() {
        $v2381 = 1;
        return $v2381;
    }
    public function getline_2383() {
        if (false) {
            yield;
        }
        $v2384 = 1;
        return $v2384;
    }
    public function getmessage() {
        $v2387 = 1;
        return $v2387;
    }
    public function getmessage_2389() {
        if (false) {
            yield;
        }
        $v2390 = 1;
        return $v2390;
    }
    public function getprevious() {
        $v2393 = 1;
        return $v2393;
    }
    public function getprevious_2395() {
        if (false) {
            yield;
        }
        $v2396 = 1;
        return $v2396;
    }
    public function gettrace() {
        $v2399 = 1;
        return $v2399;
    }
    public function gettrace_2401() {
        if (false) {
            yield;
        }
        $v2402 = 1;
        return $v2402;
    }
    public function gettraceasstring() {
        $v2405 = 1;
        return $v2405;
    }
    public function gettraceasstring_2407() {
        if (false) {
            yield;
        }
        $v2408 = 1;
        return $v2408;
    }
}
#[\AllowDynamicProperties]
class R37True_2410 {
    public static function getcode() {
        $v2412 = 1;
        return $v2412;
    }
    public static function getcode_2414() {
        if (false) {
            yield;
        }
        $v2415 = 1;
        return $v2415;
    }
    public static function getfile() {
        $v2418 = 1;
        return $v2418;
    }
    public static function getfile_2420() {
        if (false) {
            yield;
        }
        $v2421 = 1;
        return $v2421;
    }
    public static function getline() {
        $v2424 = 1;
        return $v2424;
    }
    public static function getline_2426() {
        if (false) {
            yield;
        }
        $v2427 = 1;
        return $v2427;
    }
    public static function getmessage() {
        $v2430 = 1;
        return $v2430;
    }
    public static function getmessage_2432() {
        if (false) {
            yield;
        }
        $v2433 = 1;
        return $v2433;
    }
    public static function getprevious() {
        $v2436 = 1;
        return $v2436;
    }
    public static function getprevious_2438() {
        if (false) {
            yield;
        }
        $v2439 = 1;
        return $v2439;
    }
    public static function gettrace() {
        $v2442 = 1;
        return $v2442;
    }
    public static function gettrace_2444() {
        if (false) {
            yield;
        }
        $v2445 = 1;
        return $v2445;
    }
    public static function gettraceasstring() {
        $v2448 = 1;
        return $v2448;
    }
    public static function gettraceasstring_2450() {
        if (false) {
            yield;
        }
        $v2451 = 1;
        return $v2451;
    }
}
#[\AllowDynamicProperties]
class R38False_2453 {
    public function getcode() {
        $v2455 = 1;
        return $v2455;
    }
    public function getcode_2457() {
        if (false) {
            yield;
        }
        $v2458 = 1;
        return $v2458;
    }
    public function getfile() {
        $v2461 = 1;
        return $v2461;
    }
    public function getfile_2463() {
        if (false) {
            yield;
        }
        $v2464 = 1;
        return $v2464;
    }
    public function getline() {
        $v2467 = 1;
        return $v2467;
    }
    public function getline_2469() {
        if (false) {
            yield;
        }
        $v2470 = 1;
        return $v2470;
    }
    public function getmessage() {
        $v2473 = 1;
        return $v2473;
    }
    public function getmessage_2475() {
        if (false) {
            yield;
        }
        $v2476 = 1;
        return $v2476;
    }
    public function getprevious() {
        $v2479 = 1;
        return $v2479;
    }
    public function getprevious_2481() {
        if (false) {
            yield;
        }
        $v2482 = 1;
        return $v2482;
    }
    public function gettrace() {
        $v2485 = 1;
        return $v2485;
    }
    public function gettrace_2487() {
        if (false) {
            yield;
        }
        $v2488 = 1;
        return $v2488;
    }
    public function gettraceasstring() {
        $v2491 = 1;
        return $v2491;
    }
    public function gettraceasstring_2493() {
        if (false) {
            yield;
        }
        $v2494 = 1;
        return $v2494;
    }
}
#[\AllowDynamicProperties]
class R38True_2496 {
    public static function getcode() {
        $v2498 = 1;
        return $v2498;
    }
    public static function getcode_2500() {
        if (false) {
            yield;
        }
        $v2501 = 1;
        return $v2501;
    }
    public static function getfile() {
        $v2504 = 1;
        return $v2504;
    }
    public static function getfile_2506() {
        if (false) {
            yield;
        }
        $v2507 = 1;
        return $v2507;
    }
    public static function getline() {
        $v2510 = 1;
        return $v2510;
    }
    public static function getline_2512() {
        if (false) {
            yield;
        }
        $v2513 = 1;
        return $v2513;
    }
    public static function getmessage() {
        $v2516 = 1;
        return $v2516;
    }
    public static function getmessage_2518() {
        if (false) {
            yield;
        }
        $v2519 = 1;
        return $v2519;
    }
    public static function getprevious() {
        $v2522 = 1;
        return $v2522;
    }
    public static function getprevious_2524() {
        if (false) {
            yield;
        }
        $v2525 = 1;
        return $v2525;
    }
    public static function gettrace() {
        $v2528 = 1;
        return $v2528;
    }
    public static function gettrace_2530() {
        if (false) {
            yield;
        }
        $v2531 = 1;
        return $v2531;
    }
    public static function gettraceasstring() {
        $v2534 = 1;
        return $v2534;
    }
    public static function gettraceasstring_2536() {
        if (false) {
            yield;
        }
        $v2537 = 1;
        return $v2537;
    }
}
#[\AllowDynamicProperties]
class R39False_2539 {
    public function getcode() {
        $v2541 = 1;
        return $v2541;
    }
    public function getcode_2543() {
        if (false) {
            yield;
        }
        $v2544 = 1;
        return $v2544;
    }
    public function getfile() {
        $v2547 = 1;
        return $v2547;
    }
    public function getfile_2549() {
        if (false) {
            yield;
        }
        $v2550 = 1;
        return $v2550;
    }
    public function getline() {
        $v2553 = 1;
        return $v2553;
    }
    public function getline_2555() {
        if (false) {
            yield;
        }
        $v2556 = 1;
        return $v2556;
    }
    public function getmessage() {
        $v2559 = 1;
        return $v2559;
    }
    public function getmessage_2561() {
        if (false) {
            yield;
        }
        $v2562 = 1;
        return $v2562;
    }
    public function getprevious() {
        $v2565 = 1;
        return $v2565;
    }
    public function getprevious_2567() {
        if (false) {
            yield;
        }
        $v2568 = 1;
        return $v2568;
    }
    public function gettrace() {
        $v2571 = 1;
        return $v2571;
    }
    public function gettrace_2573() {
        if (false) {
            yield;
        }
        $v2574 = 1;
        return $v2574;
    }
    public function gettraceasstring() {
        $v2577 = 1;
        return $v2577;
    }
    public function gettraceasstring_2579() {
        if (false) {
            yield;
        }
        $v2580 = 1;
        return $v2580;
    }
}
#[\AllowDynamicProperties]
class R39True_2582 {
    public static function getcode() {
        $v2584 = 1;
        return $v2584;
    }
    public static function getcode_2586() {
        if (false) {
            yield;
        }
        $v2587 = 1;
        return $v2587;
    }
    public static function getfile() {
        $v2590 = 1;
        return $v2590;
    }
    public static function getfile_2592() {
        if (false) {
            yield;
        }
        $v2593 = 1;
        return $v2593;
    }
    public static function getline() {
        $v2596 = 1;
        return $v2596;
    }
    public static function getline_2598() {
        if (false) {
            yield;
        }
        $v2599 = 1;
        return $v2599;
    }
    public static function getmessage() {
        $v2602 = 1;
        return $v2602;
    }
    public static function getmessage_2604() {
        if (false) {
            yield;
        }
        $v2605 = 1;
        return $v2605;
    }
    public static function getprevious() {
        $v2608 = 1;
        return $v2608;
    }
    public static function getprevious_2610() {
        if (false) {
            yield;
        }
        $v2611 = 1;
        return $v2611;
    }
    public static function gettrace() {
        $v2614 = 1;
        return $v2614;
    }
    public static function gettrace_2616() {
        if (false) {
            yield;
        }
        $v2617 = 1;
        return $v2617;
    }
    public static function gettraceasstring() {
        $v2620 = 1;
        return $v2620;
    }
    public static function gettraceasstring_2622() {
        if (false) {
            yield;
        }
        $v2623 = 1;
        return $v2623;
    }
}
#[\AllowDynamicProperties]
class R40False_2625 {
    public function getcode() {
        $v2627 = 1;
        return $v2627;
    }
    public function getcode_2629() {
        if (false) {
            yield;
        }
        $v2630 = 1;
        return $v2630;
    }
    public function getfile() {
        $v2633 = 1;
        return $v2633;
    }
    public function getfile_2635() {
        if (false) {
            yield;
        }
        $v2636 = 1;
        return $v2636;
    }
    public function getline() {
        $v2639 = 1;
        return $v2639;
    }
    public function getline_2641() {
        if (false) {
            yield;
        }
        $v2642 = 1;
        return $v2642;
    }
    public function getmessage() {
        $v2645 = 1;
        return $v2645;
    }
    public function getmessage_2647() {
        if (false) {
            yield;
        }
        $v2648 = 1;
        return $v2648;
    }
    public function getprevious() {
        $v2651 = 1;
        return $v2651;
    }
    public function getprevious_2653() {
        if (false) {
            yield;
        }
        $v2654 = 1;
        return $v2654;
    }
    public function gettrace() {
        $v2657 = 1;
        return $v2657;
    }
    public function gettrace_2659() {
        if (false) {
            yield;
        }
        $v2660 = 1;
        return $v2660;
    }
    public function gettraceasstring() {
        $v2663 = 1;
        return $v2663;
    }
    public function gettraceasstring_2665() {
        if (false) {
            yield;
        }
        $v2666 = 1;
        return $v2666;
    }
}
#[\AllowDynamicProperties]
class R40True_2668 {
    public static function getcode() {
        $v2670 = 1;
        return $v2670;
    }
    public static function getcode_2672() {
        if (false) {
            yield;
        }
        $v2673 = 1;
        return $v2673;
    }
    public static function getfile() {
        $v2676 = 1;
        return $v2676;
    }
    public static function getfile_2678() {
        if (false) {
            yield;
        }
        $v2679 = 1;
        return $v2679;
    }
    public static function getline() {
        $v2682 = 1;
        return $v2682;
    }
    public static function getline_2684() {
        if (false) {
            yield;
        }
        $v2685 = 1;
        return $v2685;
    }
    public static function getmessage() {
        $v2688 = 1;
        return $v2688;
    }
    public static function getmessage_2690() {
        if (false) {
            yield;
        }
        $v2691 = 1;
        return $v2691;
    }
    public static function getprevious() {
        $v2694 = 1;
        return $v2694;
    }
    public static function getprevious_2696() {
        if (false) {
            yield;
        }
        $v2697 = 1;
        return $v2697;
    }
    public static function gettrace() {
        $v2700 = 1;
        return $v2700;
    }
    public static function gettrace_2702() {
        if (false) {
            yield;
        }
        $v2703 = 1;
        return $v2703;
    }
    public static function gettraceasstring() {
        $v2706 = 1;
        return $v2706;
    }
    public static function gettraceasstring_2708() {
        if (false) {
            yield;
        }
        $v2709 = 1;
        return $v2709;
    }
}
#[\AllowDynamicProperties]
class R41False_2711 {
    public function getcode() {
        $v2713 = 1;
        return $v2713;
    }
    public function getcode_2715() {
        if (false) {
            yield;
        }
        $v2716 = 1;
        return $v2716;
    }
    public function getfile() {
        $v2719 = 1;
        return $v2719;
    }
    public function getfile_2721() {
        if (false) {
            yield;
        }
        $v2722 = 1;
        return $v2722;
    }
    public function getline() {
        $v2725 = 1;
        return $v2725;
    }
    public function getline_2727() {
        if (false) {
            yield;
        }
        $v2728 = 1;
        return $v2728;
    }
    public function getmessage() {
        $v2731 = 1;
        return $v2731;
    }
    public function getmessage_2733() {
        if (false) {
            yield;
        }
        $v2734 = 1;
        return $v2734;
    }
    public function getprevious() {
        $v2737 = 1;
        return $v2737;
    }
    public function getprevious_2739() {
        if (false) {
            yield;
        }
        $v2740 = 1;
        return $v2740;
    }
    public function gettrace() {
        $v2743 = 1;
        return $v2743;
    }
    public function gettrace_2745() {
        if (false) {
            yield;
        }
        $v2746 = 1;
        return $v2746;
    }
    public function gettraceasstring() {
        $v2749 = 1;
        return $v2749;
    }
    public function gettraceasstring_2751() {
        if (false) {
            yield;
        }
        $v2752 = 1;
        return $v2752;
    }
}
#[\AllowDynamicProperties]
class R41True_2754 {
    public static function getcode() {
        $v2756 = 1;
        return $v2756;
    }
    public static function getcode_2758() {
        if (false) {
            yield;
        }
        $v2759 = 1;
        return $v2759;
    }
    public static function getfile() {
        $v2762 = 1;
        return $v2762;
    }
    public static function getfile_2764() {
        if (false) {
            yield;
        }
        $v2765 = 1;
        return $v2765;
    }
    public static function getline() {
        $v2768 = 1;
        return $v2768;
    }
    public static function getline_2770() {
        if (false) {
            yield;
        }
        $v2771 = 1;
        return $v2771;
    }
    public static function getmessage() {
        $v2774 = 1;
        return $v2774;
    }
    public static function getmessage_2776() {
        if (false) {
            yield;
        }
        $v2777 = 1;
        return $v2777;
    }
    public static function getprevious() {
        $v2780 = 1;
        return $v2780;
    }
    public static function getprevious_2782() {
        if (false) {
            yield;
        }
        $v2783 = 1;
        return $v2783;
    }
    public static function gettrace() {
        $v2786 = 1;
        return $v2786;
    }
    public static function gettrace_2788() {
        if (false) {
            yield;
        }
        $v2789 = 1;
        return $v2789;
    }
    public static function gettraceasstring() {
        $v2792 = 1;
        return $v2792;
    }
    public static function gettraceasstring_2794() {
        if (false) {
            yield;
        }
        $v2795 = 1;
        return $v2795;
    }
}
#[\AllowDynamicProperties]
class R42False_2797 {
    public function getavailabledrivers() {
        $v2799 = 1;
        return $v2799;
    }
    public function getavailabledrivers_2801() {
        if (false) {
            yield;
        }
        $v2802 = 1;
        return $v2802;
    }
}
#[\AllowDynamicProperties]
class R42True_2804 {
    public static function getavailabledrivers() {
        $v2806 = 1;
        return $v2806;
    }
    public static function getavailabledrivers_2808() {
        if (false) {
            yield;
        }
        $v2809 = 1;
        return $v2809;
    }
}
#[\AllowDynamicProperties]
class R43False_2811 {
    public function getcode() {
        $v2813 = 1;
        return $v2813;
    }
    public function getcode_2815() {
        if (false) {
            yield;
        }
        $v2816 = 1;
        return $v2816;
    }
    public function getfile() {
        $v2819 = 1;
        return $v2819;
    }
    public function getfile_2821() {
        if (false) {
            yield;
        }
        $v2822 = 1;
        return $v2822;
    }
    public function getline() {
        $v2825 = 1;
        return $v2825;
    }
    public function getline_2827() {
        if (false) {
            yield;
        }
        $v2828 = 1;
        return $v2828;
    }
    public function getmessage() {
        $v2831 = 1;
        return $v2831;
    }
    public function getmessage_2833() {
        if (false) {
            yield;
        }
        $v2834 = 1;
        return $v2834;
    }
    public function getprevious() {
        $v2837 = 1;
        return $v2837;
    }
    public function getprevious_2839() {
        if (false) {
            yield;
        }
        $v2840 = 1;
        return $v2840;
    }
    public function gettrace() {
        $v2843 = 1;
        return $v2843;
    }
    public function gettrace_2845() {
        if (false) {
            yield;
        }
        $v2846 = 1;
        return $v2846;
    }
    public function gettraceasstring() {
        $v2849 = 1;
        return $v2849;
    }
    public function gettraceasstring_2851() {
        if (false) {
            yield;
        }
        $v2852 = 1;
        return $v2852;
    }
}
#[\AllowDynamicProperties]
class R43True_2854 {
    public static function getcode() {
        $v2856 = 1;
        return $v2856;
    }
    public static function getcode_2858() {
        if (false) {
            yield;
        }
        $v2859 = 1;
        return $v2859;
    }
    public static function getfile() {
        $v2862 = 1;
        return $v2862;
    }
    public static function getfile_2864() {
        if (false) {
            yield;
        }
        $v2865 = 1;
        return $v2865;
    }
    public static function getline() {
        $v2868 = 1;
        return $v2868;
    }
    public static function getline_2870() {
        if (false) {
            yield;
        }
        $v2871 = 1;
        return $v2871;
    }
    public static function getmessage() {
        $v2874 = 1;
        return $v2874;
    }
    public static function getmessage_2876() {
        if (false) {
            yield;
        }
        $v2877 = 1;
        return $v2877;
    }
    public static function getprevious() {
        $v2880 = 1;
        return $v2880;
    }
    public static function getprevious_2882() {
        if (false) {
            yield;
        }
        $v2883 = 1;
        return $v2883;
    }
    public static function gettrace() {
        $v2886 = 1;
        return $v2886;
    }
    public static function gettrace_2888() {
        if (false) {
            yield;
        }
        $v2889 = 1;
        return $v2889;
    }
    public static function gettraceasstring() {
        $v2892 = 1;
        return $v2892;
    }
    public static function gettraceasstring_2894() {
        if (false) {
            yield;
        }
        $v2895 = 1;
        return $v2895;
    }
}
#[\AllowDynamicProperties]
class R44False_2897 {
    public function bindcolumn() {
        $v2899 = 1;
        return $v2899;
    }
    public function bindcolumn_2901() {
        if (false) {
            yield;
        }
        $v2902 = 1;
        return $v2902;
    }
    public function bindparam() {
        $v2905 = 1;
        return $v2905;
    }
    public function bindparam_2907() {
        if (false) {
            yield;
        }
        $v2908 = 1;
        return $v2908;
    }
    public function getiterator() {
        $v2911 = 1;
        return $v2911;
    }
    public function getiterator_2913() {
        if (false) {
            yield;
        }
        $v2914 = 1;
        return $v2914;
    }
}
#[\AllowDynamicProperties]
class R44True_2916 {
    public static function bindcolumn() {
        $v2918 = 1;
        return $v2918;
    }
    public static function bindcolumn_2920() {
        if (false) {
            yield;
        }
        $v2921 = 1;
        return $v2921;
    }
    public static function bindparam() {
        $v2924 = 1;
        return $v2924;
    }
    public static function bindparam_2926() {
        if (false) {
            yield;
        }
        $v2927 = 1;
        return $v2927;
    }
    public static function getiterator() {
        $v2930 = 1;
        return $v2930;
    }
    public static function getiterator_2932() {
        if (false) {
            yield;
        }
        $v2933 = 1;
        return $v2933;
    }
}
#[\AllowDynamicProperties]
class R45False_2935 {
    public function apiversion() {
        $v2937 = 1;
        return $v2937;
    }
    public function apiversion_2939() {
        if (false) {
            yield;
        }
        $v2940 = 1;
        return $v2940;
    }
    public function cancompress() {
        $v2943 = 1;
        return $v2943;
    }
    public function cancompress_2945() {
        if (false) {
            yield;
        }
        $v2946 = 1;
        return $v2946;
    }
    public function canwrite() {
        $v2949 = 1;
        return $v2949;
    }
    public function canwrite_2951() {
        if (false) {
            yield;
        }
        $v2952 = 1;
        return $v2952;
    }
    public function createdefaultstub() {
        $v2955 = 1;
        return $v2955;
    }
    public function createdefaultstub_2957() {
        if (false) {
            yield;
        }
        $v2958 = 1;
        return $v2958;
    }
    public function getsupportedcompression() {
        $v2961 = 1;
        return $v2961;
    }
    public function getsupportedcompression_2963() {
        if (false) {
            yield;
        }
        $v2964 = 1;
        return $v2964;
    }
    public function getsupportedsignatures() {
        $v2967 = 1;
        return $v2967;
    }
    public function getsupportedsignatures_2969() {
        if (false) {
            yield;
        }
        $v2970 = 1;
        return $v2970;
    }
    public function interceptfilefuncs() {
        $v2973 = 1;
        return $v2973;
    }
    public function interceptfilefuncs_2975() {
        if (false) {
            yield;
        }
        $v2976 = 1;
        return $v2976;
    }
    public function isvalidpharfilename() {
        $v2979 = 1;
        return $v2979;
    }
    public function isvalidpharfilename_2981() {
        if (false) {
            yield;
        }
        $v2982 = 1;
        return $v2982;
    }
    public function loadphar() {
        $v2985 = 1;
        return $v2985;
    }
    public function loadphar_2987() {
        if (false) {
            yield;
        }
        $v2988 = 1;
        return $v2988;
    }
    public function mapphar() {
        $v2991 = 1;
        return $v2991;
    }
    public function mapphar_2993() {
        if (false) {
            yield;
        }
        $v2994 = 1;
        return $v2994;
    }
    public function mount() {
        $v2997 = 1;
        return $v2997;
    }
    public function mount_2999() {
        if (false) {
            yield;
        }
        $v3000 = 1;
        return $v3000;
    }
    public function mungserver() {
        $v3003 = 1;
        return $v3003;
    }
    public function mungserver_3005() {
        if (false) {
            yield;
        }
        $v3006 = 1;
        return $v3006;
    }
    public function running() {
        $v3009 = 1;
        return $v3009;
    }
    public function running_3011() {
        if (false) {
            yield;
        }
        $v3012 = 1;
        return $v3012;
    }
    public function unlinkarchive() {
        $v3015 = 1;
        return $v3015;
    }
    public function unlinkarchive_3017() {
        if (false) {
            yield;
        }
        $v3018 = 1;
        return $v3018;
    }
    public function webphar() {
        $v3021 = 1;
        return $v3021;
    }
    public function webphar_3023() {
        if (false) {
            yield;
        }
        $v3024 = 1;
        return $v3024;
    }
}
#[\AllowDynamicProperties]
class R45True_3026 {
    public static function apiversion() {
        $v3028 = 1;
        return $v3028;
    }
    public static function apiversion_3030() {
        if (false) {
            yield;
        }
        $v3031 = 1;
        return $v3031;
    }
    public static function cancompress() {
        $v3034 = 1;
        return $v3034;
    }
    public static function cancompress_3036() {
        if (false) {
            yield;
        }
        $v3037 = 1;
        return $v3037;
    }
    public static function canwrite() {
        $v3040 = 1;
        return $v3040;
    }
    public static function canwrite_3042() {
        if (false) {
            yield;
        }
        $v3043 = 1;
        return $v3043;
    }
    public static function createdefaultstub() {
        $v3046 = 1;
        return $v3046;
    }
    public static function createdefaultstub_3048() {
        if (false) {
            yield;
        }
        $v3049 = 1;
        return $v3049;
    }
    public static function getsupportedcompression() {
        $v3052 = 1;
        return $v3052;
    }
    public static function getsupportedcompression_3054() {
        if (false) {
            yield;
        }
        $v3055 = 1;
        return $v3055;
    }
    public static function getsupportedsignatures() {
        $v3058 = 1;
        return $v3058;
    }
    public static function getsupportedsignatures_3060() {
        if (false) {
            yield;
        }
        $v3061 = 1;
        return $v3061;
    }
    public static function interceptfilefuncs() {
        $v3064 = 1;
        return $v3064;
    }
    public static function interceptfilefuncs_3066() {
        if (false) {
            yield;
        }
        $v3067 = 1;
        return $v3067;
    }
    public static function isvalidpharfilename() {
        $v3070 = 1;
        return $v3070;
    }
    public static function isvalidpharfilename_3072() {
        if (false) {
            yield;
        }
        $v3073 = 1;
        return $v3073;
    }
    public static function loadphar() {
        $v3076 = 1;
        return $v3076;
    }
    public static function loadphar_3078() {
        if (false) {
            yield;
        }
        $v3079 = 1;
        return $v3079;
    }
    public static function mapphar() {
        $v3082 = 1;
        return $v3082;
    }
    public static function mapphar_3084() {
        if (false) {
            yield;
        }
        $v3085 = 1;
        return $v3085;
    }
    public static function mount() {
        $v3088 = 1;
        return $v3088;
    }
    public static function mount_3090() {
        if (false) {
            yield;
        }
        $v3091 = 1;
        return $v3091;
    }
    public static function mungserver() {
        $v3094 = 1;
        return $v3094;
    }
    public static function mungserver_3096() {
        if (false) {
            yield;
        }
        $v3097 = 1;
        return $v3097;
    }
    public static function running() {
        $v3100 = 1;
        return $v3100;
    }
    public static function running_3102() {
        if (false) {
            yield;
        }
        $v3103 = 1;
        return $v3103;
    }
    public static function unlinkarchive() {
        $v3106 = 1;
        return $v3106;
    }
    public static function unlinkarchive_3108() {
        if (false) {
            yield;
        }
        $v3109 = 1;
        return $v3109;
    }
    public static function webphar() {
        $v3112 = 1;
        return $v3112;
    }
    public static function webphar_3114() {
        if (false) {
            yield;
        }
        $v3115 = 1;
        return $v3115;
    }
}
#[\AllowDynamicProperties]
class R46False_3117 {
    public function apiversion() {
        $v3119 = 1;
        return $v3119;
    }
    public function apiversion_3121() {
        if (false) {
            yield;
        }
        $v3122 = 1;
        return $v3122;
    }
    public function cancompress() {
        $v3125 = 1;
        return $v3125;
    }
    public function cancompress_3127() {
        if (false) {
            yield;
        }
        $v3128 = 1;
        return $v3128;
    }
    public function canwrite() {
        $v3131 = 1;
        return $v3131;
    }
    public function canwrite_3133() {
        if (false) {
            yield;
        }
        $v3134 = 1;
        return $v3134;
    }
    public function createdefaultstub() {
        $v3137 = 1;
        return $v3137;
    }
    public function createdefaultstub_3139() {
        if (false) {
            yield;
        }
        $v3140 = 1;
        return $v3140;
    }
    public function getsupportedcompression() {
        $v3143 = 1;
        return $v3143;
    }
    public function getsupportedcompression_3145() {
        if (false) {
            yield;
        }
        $v3146 = 1;
        return $v3146;
    }
    public function getsupportedsignatures() {
        $v3149 = 1;
        return $v3149;
    }
    public function getsupportedsignatures_3151() {
        if (false) {
            yield;
        }
        $v3152 = 1;
        return $v3152;
    }
    public function interceptfilefuncs() {
        $v3155 = 1;
        return $v3155;
    }
    public function interceptfilefuncs_3157() {
        if (false) {
            yield;
        }
        $v3158 = 1;
        return $v3158;
    }
    public function isvalidpharfilename() {
        $v3161 = 1;
        return $v3161;
    }
    public function isvalidpharfilename_3163() {
        if (false) {
            yield;
        }
        $v3164 = 1;
        return $v3164;
    }
    public function loadphar() {
        $v3167 = 1;
        return $v3167;
    }
    public function loadphar_3169() {
        if (false) {
            yield;
        }
        $v3170 = 1;
        return $v3170;
    }
    public function mapphar() {
        $v3173 = 1;
        return $v3173;
    }
    public function mapphar_3175() {
        if (false) {
            yield;
        }
        $v3176 = 1;
        return $v3176;
    }
    public function mount() {
        $v3179 = 1;
        return $v3179;
    }
    public function mount_3181() {
        if (false) {
            yield;
        }
        $v3182 = 1;
        return $v3182;
    }
    public function mungserver() {
        $v3185 = 1;
        return $v3185;
    }
    public function mungserver_3187() {
        if (false) {
            yield;
        }
        $v3188 = 1;
        return $v3188;
    }
    public function running() {
        $v3191 = 1;
        return $v3191;
    }
    public function running_3193() {
        if (false) {
            yield;
        }
        $v3194 = 1;
        return $v3194;
    }
    public function unlinkarchive() {
        $v3197 = 1;
        return $v3197;
    }
    public function unlinkarchive_3199() {
        if (false) {
            yield;
        }
        $v3200 = 1;
        return $v3200;
    }
    public function webphar() {
        $v3203 = 1;
        return $v3203;
    }
    public function webphar_3205() {
        if (false) {
            yield;
        }
        $v3206 = 1;
        return $v3206;
    }
}
#[\AllowDynamicProperties]
class R46True_3208 {
    public static function apiversion() {
        $v3210 = 1;
        return $v3210;
    }
    public static function apiversion_3212() {
        if (false) {
            yield;
        }
        $v3213 = 1;
        return $v3213;
    }
    public static function cancompress() {
        $v3216 = 1;
        return $v3216;
    }
    public static function cancompress_3218() {
        if (false) {
            yield;
        }
        $v3219 = 1;
        return $v3219;
    }
    public static function canwrite() {
        $v3222 = 1;
        return $v3222;
    }
    public static function canwrite_3224() {
        if (false) {
            yield;
        }
        $v3225 = 1;
        return $v3225;
    }
    public static function createdefaultstub() {
        $v3228 = 1;
        return $v3228;
    }
    public static function createdefaultstub_3230() {
        if (false) {
            yield;
        }
        $v3231 = 1;
        return $v3231;
    }
    public static function getsupportedcompression() {
        $v3234 = 1;
        return $v3234;
    }
    public static function getsupportedcompression_3236() {
        if (false) {
            yield;
        }
        $v3237 = 1;
        return $v3237;
    }
    public static function getsupportedsignatures() {
        $v3240 = 1;
        return $v3240;
    }
    public static function getsupportedsignatures_3242() {
        if (false) {
            yield;
        }
        $v3243 = 1;
        return $v3243;
    }
    public static function interceptfilefuncs() {
        $v3246 = 1;
        return $v3246;
    }
    public static function interceptfilefuncs_3248() {
        if (false) {
            yield;
        }
        $v3249 = 1;
        return $v3249;
    }
    public static function isvalidpharfilename() {
        $v3252 = 1;
        return $v3252;
    }
    public static function isvalidpharfilename_3254() {
        if (false) {
            yield;
        }
        $v3255 = 1;
        return $v3255;
    }
    public static function loadphar() {
        $v3258 = 1;
        return $v3258;
    }
    public static function loadphar_3260() {
        if (false) {
            yield;
        }
        $v3261 = 1;
        return $v3261;
    }
    public static function mapphar() {
        $v3264 = 1;
        return $v3264;
    }
    public static function mapphar_3266() {
        if (false) {
            yield;
        }
        $v3267 = 1;
        return $v3267;
    }
    public static function mount() {
        $v3270 = 1;
        return $v3270;
    }
    public static function mount_3272() {
        if (false) {
            yield;
        }
        $v3273 = 1;
        return $v3273;
    }
    public static function mungserver() {
        $v3276 = 1;
        return $v3276;
    }
    public static function mungserver_3278() {
        if (false) {
            yield;
        }
        $v3279 = 1;
        return $v3279;
    }
    public static function running() {
        $v3282 = 1;
        return $v3282;
    }
    public static function running_3284() {
        if (false) {
            yield;
        }
        $v3285 = 1;
        return $v3285;
    }
    public static function unlinkarchive() {
        $v3288 = 1;
        return $v3288;
    }
    public static function unlinkarchive_3290() {
        if (false) {
            yield;
        }
        $v3291 = 1;
        return $v3291;
    }
    public static function webphar() {
        $v3294 = 1;
        return $v3294;
    }
    public static function webphar_3296() {
        if (false) {
            yield;
        }
        $v3297 = 1;
        return $v3297;
    }
}
#[\AllowDynamicProperties]
class R47False_3299 {
    public function getcode() {
        $v3301 = 1;
        return $v3301;
    }
    public function getcode_3303() {
        if (false) {
            yield;
        }
        $v3304 = 1;
        return $v3304;
    }
    public function getfile() {
        $v3307 = 1;
        return $v3307;
    }
    public function getfile_3309() {
        if (false) {
            yield;
        }
        $v3310 = 1;
        return $v3310;
    }
    public function getline() {
        $v3313 = 1;
        return $v3313;
    }
    public function getline_3315() {
        if (false) {
            yield;
        }
        $v3316 = 1;
        return $v3316;
    }
    public function getmessage() {
        $v3319 = 1;
        return $v3319;
    }
    public function getmessage_3321() {
        if (false) {
            yield;
        }
        $v3322 = 1;
        return $v3322;
    }
    public function getprevious() {
        $v3325 = 1;
        return $v3325;
    }
    public function getprevious_3327() {
        if (false) {
            yield;
        }
        $v3328 = 1;
        return $v3328;
    }
    public function gettrace() {
        $v3331 = 1;
        return $v3331;
    }
    public function gettrace_3333() {
        if (false) {
            yield;
        }
        $v3334 = 1;
        return $v3334;
    }
    public function gettraceasstring() {
        $v3337 = 1;
        return $v3337;
    }
    public function gettraceasstring_3339() {
        if (false) {
            yield;
        }
        $v3340 = 1;
        return $v3340;
    }
}
#[\AllowDynamicProperties]
class R47True_3342 {
    public static function getcode() {
        $v3344 = 1;
        return $v3344;
    }
    public static function getcode_3346() {
        if (false) {
            yield;
        }
        $v3347 = 1;
        return $v3347;
    }
    public static function getfile() {
        $v3350 = 1;
        return $v3350;
    }
    public static function getfile_3352() {
        if (false) {
            yield;
        }
        $v3353 = 1;
        return $v3353;
    }
    public static function getline() {
        $v3356 = 1;
        return $v3356;
    }
    public static function getline_3358() {
        if (false) {
            yield;
        }
        $v3359 = 1;
        return $v3359;
    }
    public static function getmessage() {
        $v3362 = 1;
        return $v3362;
    }
    public static function getmessage_3364() {
        if (false) {
            yield;
        }
        $v3365 = 1;
        return $v3365;
    }
    public static function getprevious() {
        $v3368 = 1;
        return $v3368;
    }
    public static function getprevious_3370() {
        if (false) {
            yield;
        }
        $v3371 = 1;
        return $v3371;
    }
    public static function gettrace() {
        $v3374 = 1;
        return $v3374;
    }
    public static function gettrace_3376() {
        if (false) {
            yield;
        }
        $v3377 = 1;
        return $v3377;
    }
    public static function gettraceasstring() {
        $v3380 = 1;
        return $v3380;
    }
    public static function gettraceasstring_3382() {
        if (false) {
            yield;
        }
        $v3383 = 1;
        return $v3383;
    }
}
#[\AllowDynamicProperties]
class R48False_3385 {
    public function filter() {
        $v3387 = 1;
        return $v3387;
    }
    public function filter_3389() {
        if (false) {
            yield;
        }
        $v3390 = 1;
        return $v3390;
    }
}
#[\AllowDynamicProperties]
class R48True_3392 {
    public static function filter() {
        $v3394 = 1;
        return $v3394;
    }
    public static function filter_3396() {
        if (false) {
            yield;
        }
        $v3397 = 1;
        return $v3397;
    }
}
#[\AllowDynamicProperties]
class R49False_3399 {
    public function gettokenname() {
        $v3401 = 1;
        return $v3401;
    }
    public function gettokenname_3403() {
        if (false) {
            yield;
        }
        $v3404 = 1;
        return $v3404;
    }
    public function is() {
        $v3407 = 1;
        return $v3407;
    }
    public function is_3409() {
        if (false) {
            yield;
        }
        $v3410 = 1;
        return $v3410;
    }
    public function isignorable() {
        $v3413 = 1;
        return $v3413;
    }
    public function isignorable_3415() {
        if (false) {
            yield;
        }
        $v3416 = 1;
        return $v3416;
    }
    public function tokenize() {
        $v3419 = 1;
        return $v3419;
    }
    public function tokenize_3421() {
        if (false) {
            yield;
        }
        $v3422 = 1;
        return $v3422;
    }
}
#[\AllowDynamicProperties]
class R49True_3424 {
    public static function gettokenname() {
        $v3426 = 1;
        return $v3426;
    }
    public static function gettokenname_3428() {
        if (false) {
            yield;
        }
        $v3429 = 1;
        return $v3429;
    }
    public static function is() {
        $v3432 = 1;
        return $v3432;
    }
    public static function is_3434() {
        if (false) {
            yield;
        }
        $v3435 = 1;
        return $v3435;
    }
    public static function isignorable() {
        $v3438 = 1;
        return $v3438;
    }
    public static function isignorable_3440() {
        if (false) {
            yield;
        }
        $v3441 = 1;
        return $v3441;
    }
    public static function tokenize() {
        $v3444 = 1;
        return $v3444;
    }
    public static function tokenize_3446() {
        if (false) {
            yield;
        }
        $v3447 = 1;
        return $v3447;
    }
}
#[\AllowDynamicProperties]
class R50False_3449 {
    public function getcode() {
        $v3451 = 1;
        return $v3451;
    }
    public function getcode_3453() {
        if (false) {
            yield;
        }
        $v3454 = 1;
        return $v3454;
    }
    public function getfile() {
        $v3457 = 1;
        return $v3457;
    }
    public function getfile_3459() {
        if (false) {
            yield;
        }
        $v3460 = 1;
        return $v3460;
    }
    public function getline() {
        $v3463 = 1;
        return $v3463;
    }
    public function getline_3465() {
        if (false) {
            yield;
        }
        $v3466 = 1;
        return $v3466;
    }
    public function getmessage() {
        $v3469 = 1;
        return $v3469;
    }
    public function getmessage_3471() {
        if (false) {
            yield;
        }
        $v3472 = 1;
        return $v3472;
    }
    public function getprevious() {
        $v3475 = 1;
        return $v3475;
    }
    public function getprevious_3477() {
        if (false) {
            yield;
        }
        $v3478 = 1;
        return $v3478;
    }
    public function gettrace() {
        $v3481 = 1;
        return $v3481;
    }
    public function gettrace_3483() {
        if (false) {
            yield;
        }
        $v3484 = 1;
        return $v3484;
    }
    public function gettraceasstring() {
        $v3487 = 1;
        return $v3487;
    }
    public function gettraceasstring_3489() {
        if (false) {
            yield;
        }
        $v3490 = 1;
        return $v3490;
    }
}
#[\AllowDynamicProperties]
class R50True_3492 {
    public static function getcode() {
        $v3494 = 1;
        return $v3494;
    }
    public static function getcode_3496() {
        if (false) {
            yield;
        }
        $v3497 = 1;
        return $v3497;
    }
    public static function getfile() {
        $v3500 = 1;
        return $v3500;
    }
    public static function getfile_3502() {
        if (false) {
            yield;
        }
        $v3503 = 1;
        return $v3503;
    }
    public static function getline() {
        $v3506 = 1;
        return $v3506;
    }
    public static function getline_3508() {
        if (false) {
            yield;
        }
        $v3509 = 1;
        return $v3509;
    }
    public static function getmessage() {
        $v3512 = 1;
        return $v3512;
    }
    public static function getmessage_3514() {
        if (false) {
            yield;
        }
        $v3515 = 1;
        return $v3515;
    }
    public static function getprevious() {
        $v3518 = 1;
        return $v3518;
    }
    public static function getprevious_3520() {
        if (false) {
            yield;
        }
        $v3521 = 1;
        return $v3521;
    }
    public static function gettrace() {
        $v3524 = 1;
        return $v3524;
    }
    public static function gettrace_3526() {
        if (false) {
            yield;
        }
        $v3527 = 1;
        return $v3527;
    }
    public static function gettraceasstring() {
        $v3530 = 1;
        return $v3530;
    }
    public static function gettraceasstring_3532() {
        if (false) {
            yield;
        }
        $v3533 = 1;
        return $v3533;
    }
}
#[\AllowDynamicProperties]
class R51False_3535 {
    public function getmodifiernames() {
        $v3537 = 1;
        return $v3537;
    }
    public function getmodifiernames_3539() {
        if (false) {
            yield;
        }
        $v3540 = 1;
        return $v3540;
    }
}
#[\AllowDynamicProperties]
class R51True_3542 {
    public static function getmodifiernames() {
        $v3544 = 1;
        return $v3544;
    }
    public static function getmodifiernames_3546() {
        if (false) {
            yield;
        }
        $v3547 = 1;
        return $v3547;
    }
}
#[\AllowDynamicProperties]
class R52False_3549 {
    public function getarguments() {
        $v3551 = 1;
        return $v3551;
    }
    public function getarguments_3553() {
        if (false) {
            yield;
        }
        $v3554 = 1;
        return $v3554;
    }
    public function getname() {
        $v3557 = 1;
        return $v3557;
    }
    public function getname_3559() {
        if (false) {
            yield;
        }
        $v3560 = 1;
        return $v3560;
    }
    public function gettarget() {
        $v3563 = 1;
        return $v3563;
    }
    public function gettarget_3565() {
        if (false) {
            yield;
        }
        $v3566 = 1;
        return $v3566;
    }
    public function isrepeated() {
        $v3569 = 1;
        return $v3569;
    }
    public function isrepeated_3571() {
        if (false) {
            yield;
        }
        $v3572 = 1;
        return $v3572;
    }
    public function newinstance() {
        $v3575 = 1;
        return $v3575;
    }
    public function newinstance_3577() {
        if (false) {
            yield;
        }
        $v3578 = 1;
        return $v3578;
    }
}
#[\AllowDynamicProperties]
class R52True_3580 {
    public static function getarguments() {
        $v3582 = 1;
        return $v3582;
    }
    public static function getarguments_3584() {
        if (false) {
            yield;
        }
        $v3585 = 1;
        return $v3585;
    }
    public static function getname() {
        $v3588 = 1;
        return $v3588;
    }
    public static function getname_3590() {
        if (false) {
            yield;
        }
        $v3591 = 1;
        return $v3591;
    }
    public static function gettarget() {
        $v3594 = 1;
        return $v3594;
    }
    public static function gettarget_3596() {
        if (false) {
            yield;
        }
        $v3597 = 1;
        return $v3597;
    }
    public static function isrepeated() {
        $v3600 = 1;
        return $v3600;
    }
    public static function isrepeated_3602() {
        if (false) {
            yield;
        }
        $v3603 = 1;
        return $v3603;
    }
    public static function newinstance() {
        $v3606 = 1;
        return $v3606;
    }
    public static function newinstance_3608() {
        if (false) {
            yield;
        }
        $v3609 = 1;
        return $v3609;
    }
}
#[\AllowDynamicProperties]
class R53False_3611 {
    public function getattributes() {
        $v3613 = 1;
        return $v3613;
    }
    public function getattributes_3615() {
        if (false) {
            yield;
        }
        $v3616 = 1;
        return $v3616;
    }
    public function isenum() {
        $v3619 = 1;
        return $v3619;
    }
    public function isenum_3621() {
        if (false) {
            yield;
        }
        $v3622 = 1;
        return $v3622;
    }
    public function isreadonly() {
        $v3625 = 1;
        return $v3625;
    }
    public function isreadonly_3627() {
        if (false) {
            yield;
        }
        $v3628 = 1;
        return $v3628;
    }
}
#[\AllowDynamicProperties]
class R53True_3630 {
    public static function getattributes() {
        $v3632 = 1;
        return $v3632;
    }
    public static function getattributes_3634() {
        if (false) {
            yield;
        }
        $v3635 = 1;
        return $v3635;
    }
    public static function isenum() {
        $v3638 = 1;
        return $v3638;
    }
    public static function isenum_3640() {
        if (false) {
            yield;
        }
        $v3641 = 1;
        return $v3641;
    }
    public static function isreadonly() {
        $v3644 = 1;
        return $v3644;
    }
    public static function isreadonly_3646() {
        if (false) {
            yield;
        }
        $v3647 = 1;
        return $v3647;
    }
}
#[\AllowDynamicProperties]
class R54False_3649 {
    public function getattributes() {
        $v3651 = 1;
        return $v3651;
    }
    public function getattributes_3653() {
        if (false) {
            yield;
        }
        $v3654 = 1;
        return $v3654;
    }
    public function isenumcase() {
        $v3657 = 1;
        return $v3657;
    }
    public function isenumcase_3659() {
        if (false) {
            yield;
        }
        $v3660 = 1;
        return $v3660;
    }
    public function isfinal() {
        $v3663 = 1;
        return $v3663;
    }
    public function isfinal_3665() {
        if (false) {
            yield;
        }
        $v3666 = 1;
        return $v3666;
    }
}
#[\AllowDynamicProperties]
class R54True_3668 {
    public static function getattributes() {
        $v3670 = 1;
        return $v3670;
    }
    public static function getattributes_3672() {
        if (false) {
            yield;
        }
        $v3673 = 1;
        return $v3673;
    }
    public static function isenumcase() {
        $v3676 = 1;
        return $v3676;
    }
    public static function isenumcase_3678() {
        if (false) {
            yield;
        }
        $v3679 = 1;
        return $v3679;
    }
    public static function isfinal() {
        $v3682 = 1;
        return $v3682;
    }
    public static function isfinal_3684() {
        if (false) {
            yield;
        }
        $v3685 = 1;
        return $v3685;
    }
}
#[\AllowDynamicProperties]
class R55False_3687 {
    public function getattributes() {
        $v3689 = 1;
        return $v3689;
    }
    public function getattributes_3691() {
        if (false) {
            yield;
        }
        $v3692 = 1;
        return $v3692;
    }
    public function getbackingtype() {
        $v3695 = 1;
        return $v3695;
    }
    public function getbackingtype_3697() {
        if (false) {
            yield;
        }
        $v3698 = 1;
        return $v3698;
    }
    public function getcase() {
        $v3701 = 1;
        return $v3701;
    }
    public function getcase_3703() {
        if (false) {
            yield;
        }
        $v3704 = 1;
        return $v3704;
    }
    public function getcases() {
        $v3707 = 1;
        return $v3707;
    }
    public function getcases_3709() {
        if (false) {
            yield;
        }
        $v3710 = 1;
        return $v3710;
    }
    public function hascase() {
        $v3713 = 1;
        return $v3713;
    }
    public function hascase_3715() {
        if (false) {
            yield;
        }
        $v3716 = 1;
        return $v3716;
    }
    public function isbacked() {
        $v3719 = 1;
        return $v3719;
    }
    public function isbacked_3721() {
        if (false) {
            yield;
        }
        $v3722 = 1;
        return $v3722;
    }
    public function isenum() {
        $v3725 = 1;
        return $v3725;
    }
    public function isenum_3727() {
        if (false) {
            yield;
        }
        $v3728 = 1;
        return $v3728;
    }
    public function isreadonly() {
        $v3731 = 1;
        return $v3731;
    }
    public function isreadonly_3733() {
        if (false) {
            yield;
        }
        $v3734 = 1;
        return $v3734;
    }
}
#[\AllowDynamicProperties]
class R55True_3736 {
    public static function getattributes() {
        $v3738 = 1;
        return $v3738;
    }
    public static function getattributes_3740() {
        if (false) {
            yield;
        }
        $v3741 = 1;
        return $v3741;
    }
    public static function getbackingtype() {
        $v3744 = 1;
        return $v3744;
    }
    public static function getbackingtype_3746() {
        if (false) {
            yield;
        }
        $v3747 = 1;
        return $v3747;
    }
    public static function getcase() {
        $v3750 = 1;
        return $v3750;
    }
    public static function getcase_3752() {
        if (false) {
            yield;
        }
        $v3753 = 1;
        return $v3753;
    }
    public static function getcases() {
        $v3756 = 1;
        return $v3756;
    }
    public static function getcases_3758() {
        if (false) {
            yield;
        }
        $v3759 = 1;
        return $v3759;
    }
    public static function hascase() {
        $v3762 = 1;
        return $v3762;
    }
    public static function hascase_3764() {
        if (false) {
            yield;
        }
        $v3765 = 1;
        return $v3765;
    }
    public static function isbacked() {
        $v3768 = 1;
        return $v3768;
    }
    public static function isbacked_3770() {
        if (false) {
            yield;
        }
        $v3771 = 1;
        return $v3771;
    }
    public static function isenum() {
        $v3774 = 1;
        return $v3774;
    }
    public static function isenum_3776() {
        if (false) {
            yield;
        }
        $v3777 = 1;
        return $v3777;
    }
    public static function isreadonly() {
        $v3780 = 1;
        return $v3780;
    }
    public static function isreadonly_3782() {
        if (false) {
            yield;
        }
        $v3783 = 1;
        return $v3783;
    }
}
#[\AllowDynamicProperties]
class R56False_3785 {
    public function getattributes() {
        $v3787 = 1;
        return $v3787;
    }
    public function getattributes_3789() {
        if (false) {
            yield;
        }
        $v3790 = 1;
        return $v3790;
    }
    public function getbackingvalue() {
        $v3793 = 1;
        return $v3793;
    }
    public function getbackingvalue_3795() {
        if (false) {
            yield;
        }
        $v3796 = 1;
        return $v3796;
    }
    public function getenum() {
        $v3799 = 1;
        return $v3799;
    }
    public function getenum_3801() {
        if (false) {
            yield;
        }
        $v3802 = 1;
        return $v3802;
    }
    public function getvalue() {
        $v3805 = 1;
        return $v3805;
    }
    public function getvalue_3807() {
        if (false) {
            yield;
        }
        $v3808 = 1;
        return $v3808;
    }
    public function isenumcase() {
        $v3811 = 1;
        return $v3811;
    }
    public function isenumcase_3813() {
        if (false) {
            yield;
        }
        $v3814 = 1;
        return $v3814;
    }
    public function isfinal() {
        $v3817 = 1;
        return $v3817;
    }
    public function isfinal_3819() {
        if (false) {
            yield;
        }
        $v3820 = 1;
        return $v3820;
    }
}
#[\AllowDynamicProperties]
class R56True_3822 {
    public static function getattributes() {
        $v3824 = 1;
        return $v3824;
    }
    public static function getattributes_3826() {
        if (false) {
            yield;
        }
        $v3827 = 1;
        return $v3827;
    }
    public static function getbackingvalue() {
        $v3830 = 1;
        return $v3830;
    }
    public static function getbackingvalue_3832() {
        if (false) {
            yield;
        }
        $v3833 = 1;
        return $v3833;
    }
    public static function getenum() {
        $v3836 = 1;
        return $v3836;
    }
    public static function getenum_3838() {
        if (false) {
            yield;
        }
        $v3839 = 1;
        return $v3839;
    }
    public static function getvalue() {
        $v3842 = 1;
        return $v3842;
    }
    public static function getvalue_3844() {
        if (false) {
            yield;
        }
        $v3845 = 1;
        return $v3845;
    }
    public static function isenumcase() {
        $v3848 = 1;
        return $v3848;
    }
    public static function isenumcase_3850() {
        if (false) {
            yield;
        }
        $v3851 = 1;
        return $v3851;
    }
    public static function isfinal() {
        $v3854 = 1;
        return $v3854;
    }
    public static function isfinal_3856() {
        if (false) {
            yield;
        }
        $v3857 = 1;
        return $v3857;
    }
}
#[\AllowDynamicProperties]
class R57False_3859 {
    public function getattributes() {
        $v3861 = 1;
        return $v3861;
    }
    public function getattributes_3863() {
        if (false) {
            yield;
        }
        $v3864 = 1;
        return $v3864;
    }
    public function getenum() {
        $v3867 = 1;
        return $v3867;
    }
    public function getenum_3869() {
        if (false) {
            yield;
        }
        $v3870 = 1;
        return $v3870;
    }
    public function getvalue() {
        $v3873 = 1;
        return $v3873;
    }
    public function getvalue_3875() {
        if (false) {
            yield;
        }
        $v3876 = 1;
        return $v3876;
    }
    public function isenumcase() {
        $v3879 = 1;
        return $v3879;
    }
    public function isenumcase_3881() {
        if (false) {
            yield;
        }
        $v3882 = 1;
        return $v3882;
    }
    public function isfinal() {
        $v3885 = 1;
        return $v3885;
    }
    public function isfinal_3887() {
        if (false) {
            yield;
        }
        $v3888 = 1;
        return $v3888;
    }
}
#[\AllowDynamicProperties]
class R57True_3890 {
    public static function getattributes() {
        $v3892 = 1;
        return $v3892;
    }
    public static function getattributes_3894() {
        if (false) {
            yield;
        }
        $v3895 = 1;
        return $v3895;
    }
    public static function getenum() {
        $v3898 = 1;
        return $v3898;
    }
    public static function getenum_3900() {
        if (false) {
            yield;
        }
        $v3901 = 1;
        return $v3901;
    }
    public static function getvalue() {
        $v3904 = 1;
        return $v3904;
    }
    public static function getvalue_3906() {
        if (false) {
            yield;
        }
        $v3907 = 1;
        return $v3907;
    }
    public static function isenumcase() {
        $v3910 = 1;
        return $v3910;
    }
    public static function isenumcase_3912() {
        if (false) {
            yield;
        }
        $v3913 = 1;
        return $v3913;
    }
    public static function isfinal() {
        $v3916 = 1;
        return $v3916;
    }
    public static function isfinal_3918() {
        if (false) {
            yield;
        }
        $v3919 = 1;
        return $v3919;
    }
}
#[\AllowDynamicProperties]
class R58False_3921 {
    public function getcode() {
        $v3923 = 1;
        return $v3923;
    }
    public function getcode_3925() {
        if (false) {
            yield;
        }
        $v3926 = 1;
        return $v3926;
    }
    public function getfile() {
        $v3929 = 1;
        return $v3929;
    }
    public function getfile_3931() {
        if (false) {
            yield;
        }
        $v3932 = 1;
        return $v3932;
    }
    public function getline() {
        $v3935 = 1;
        return $v3935;
    }
    public function getline_3937() {
        if (false) {
            yield;
        }
        $v3938 = 1;
        return $v3938;
    }
    public function getmessage() {
        $v3941 = 1;
        return $v3941;
    }
    public function getmessage_3943() {
        if (false) {
            yield;
        }
        $v3944 = 1;
        return $v3944;
    }
    public function getprevious() {
        $v3947 = 1;
        return $v3947;
    }
    public function getprevious_3949() {
        if (false) {
            yield;
        }
        $v3950 = 1;
        return $v3950;
    }
    public function gettrace() {
        $v3953 = 1;
        return $v3953;
    }
    public function gettrace_3955() {
        if (false) {
            yield;
        }
        $v3956 = 1;
        return $v3956;
    }
    public function gettraceasstring() {
        $v3959 = 1;
        return $v3959;
    }
    public function gettraceasstring_3961() {
        if (false) {
            yield;
        }
        $v3962 = 1;
        return $v3962;
    }
}
#[\AllowDynamicProperties]
class R58True_3964 {
    public static function getcode() {
        $v3966 = 1;
        return $v3966;
    }
    public static function getcode_3968() {
        if (false) {
            yield;
        }
        $v3969 = 1;
        return $v3969;
    }
    public static function getfile() {
        $v3972 = 1;
        return $v3972;
    }
    public static function getfile_3974() {
        if (false) {
            yield;
        }
        $v3975 = 1;
        return $v3975;
    }
    public static function getline() {
        $v3978 = 1;
        return $v3978;
    }
    public static function getline_3980() {
        if (false) {
            yield;
        }
        $v3981 = 1;
        return $v3981;
    }
    public static function getmessage() {
        $v3984 = 1;
        return $v3984;
    }
    public static function getmessage_3986() {
        if (false) {
            yield;
        }
        $v3987 = 1;
        return $v3987;
    }
    public static function getprevious() {
        $v3990 = 1;
        return $v3990;
    }
    public static function getprevious_3992() {
        if (false) {
            yield;
        }
        $v3993 = 1;
        return $v3993;
    }
    public static function gettrace() {
        $v3996 = 1;
        return $v3996;
    }
    public static function gettrace_3998() {
        if (false) {
            yield;
        }
        $v3999 = 1;
        return $v3999;
    }
    public static function gettraceasstring() {
        $v4002 = 1;
        return $v4002;
    }
    public static function gettraceasstring_4004() {
        if (false) {
            yield;
        }
        $v4005 = 1;
        return $v4005;
    }
}
#[\AllowDynamicProperties]
class R59False_4007 {
    public function getattributes() {
        $v4009 = 1;
        return $v4009;
    }
    public function getattributes_4011() {
        if (false) {
            yield;
        }
        $v4012 = 1;
        return $v4012;
    }
    public function getclosureusedvariables() {
        $v4015 = 1;
        return $v4015;
    }
    public function getclosureusedvariables_4017() {
        if (false) {
            yield;
        }
        $v4018 = 1;
        return $v4018;
    }
    public function gettentativereturntype() {
        $v4021 = 1;
        return $v4021;
    }
    public function gettentativereturntype_4023() {
        if (false) {
            yield;
        }
        $v4024 = 1;
        return $v4024;
    }
    public function hastentativereturntype() {
        $v4027 = 1;
        return $v4027;
    }
    public function hastentativereturntype_4029() {
        if (false) {
            yield;
        }
        $v4030 = 1;
        return $v4030;
    }
    public function isanonymous() {
        $v4033 = 1;
        return $v4033;
    }
    public function isanonymous_4035() {
        if (false) {
            yield;
        }
        $v4036 = 1;
        return $v4036;
    }
}
#[\AllowDynamicProperties]
class R59True_4038 {
    public static function getattributes() {
        $v4040 = 1;
        return $v4040;
    }
    public static function getattributes_4042() {
        if (false) {
            yield;
        }
        $v4043 = 1;
        return $v4043;
    }
    public static function getclosureusedvariables() {
        $v4046 = 1;
        return $v4046;
    }
    public static function getclosureusedvariables_4048() {
        if (false) {
            yield;
        }
        $v4049 = 1;
        return $v4049;
    }
    public static function gettentativereturntype() {
        $v4052 = 1;
        return $v4052;
    }
    public static function gettentativereturntype_4054() {
        if (false) {
            yield;
        }
        $v4055 = 1;
        return $v4055;
    }
    public static function hastentativereturntype() {
        $v4058 = 1;
        return $v4058;
    }
    public static function hastentativereturntype_4060() {
        if (false) {
            yield;
        }
        $v4061 = 1;
        return $v4061;
    }
    public static function isanonymous() {
        $v4064 = 1;
        return $v4064;
    }
    public static function isanonymous_4066() {
        if (false) {
            yield;
        }
        $v4067 = 1;
        return $v4067;
    }
}
#[\AllowDynamicProperties]
class R60False_4069 {
    public function getattributes() {
        $v4071 = 1;
        return $v4071;
    }
    public function getattributes_4073() {
        if (false) {
            yield;
        }
        $v4074 = 1;
        return $v4074;
    }
    public function getclosureusedvariables() {
        $v4077 = 1;
        return $v4077;
    }
    public function getclosureusedvariables_4079() {
        if (false) {
            yield;
        }
        $v4080 = 1;
        return $v4080;
    }
    public function gettentativereturntype() {
        $v4083 = 1;
        return $v4083;
    }
    public function gettentativereturntype_4085() {
        if (false) {
            yield;
        }
        $v4086 = 1;
        return $v4086;
    }
    public function hastentativereturntype() {
        $v4089 = 1;
        return $v4089;
    }
    public function hastentativereturntype_4091() {
        if (false) {
            yield;
        }
        $v4092 = 1;
        return $v4092;
    }
}
#[\AllowDynamicProperties]
class R60True_4094 {
    public static function getattributes() {
        $v4096 = 1;
        return $v4096;
    }
    public static function getattributes_4098() {
        if (false) {
            yield;
        }
        $v4099 = 1;
        return $v4099;
    }
    public static function getclosureusedvariables() {
        $v4102 = 1;
        return $v4102;
    }
    public static function getclosureusedvariables_4104() {
        if (false) {
            yield;
        }
        $v4105 = 1;
        return $v4105;
    }
    public static function gettentativereturntype() {
        $v4108 = 1;
        return $v4108;
    }
    public static function gettentativereturntype_4110() {
        if (false) {
            yield;
        }
        $v4111 = 1;
        return $v4111;
    }
    public static function hastentativereturntype() {
        $v4114 = 1;
        return $v4114;
    }
    public static function hastentativereturntype_4116() {
        if (false) {
            yield;
        }
        $v4117 = 1;
        return $v4117;
    }
}
#[\AllowDynamicProperties]
class R61False_4119 {
    public function gettypes() {
        $v4121 = 1;
        return $v4121;
    }
    public function gettypes_4123() {
        if (false) {
            yield;
        }
        $v4124 = 1;
        return $v4124;
    }
}
#[\AllowDynamicProperties]
class R61True_4126 {
    public static function gettypes() {
        $v4128 = 1;
        return $v4128;
    }
    public static function gettypes_4130() {
        if (false) {
            yield;
        }
        $v4131 = 1;
        return $v4131;
    }
}
#[\AllowDynamicProperties]
class R62False_4133 {
    public function getattributes() {
        $v4135 = 1;
        return $v4135;
    }
    public function getattributes_4137() {
        if (false) {
            yield;
        }
        $v4138 = 1;
        return $v4138;
    }
    public function getclosureusedvariables() {
        $v4141 = 1;
        return $v4141;
    }
    public function getclosureusedvariables_4143() {
        if (false) {
            yield;
        }
        $v4144 = 1;
        return $v4144;
    }
    public function gettentativereturntype() {
        $v4147 = 1;
        return $v4147;
    }
    public function gettentativereturntype_4149() {
        if (false) {
            yield;
        }
        $v4150 = 1;
        return $v4150;
    }
    public function hasprototype() {
        $v4153 = 1;
        return $v4153;
    }
    public function hasprototype_4155() {
        if (false) {
            yield;
        }
        $v4156 = 1;
        return $v4156;
    }
    public function hastentativereturntype() {
        $v4159 = 1;
        return $v4159;
    }
    public function hastentativereturntype_4161() {
        if (false) {
            yield;
        }
        $v4162 = 1;
        return $v4162;
    }
}
#[\AllowDynamicProperties]
class R62True_4164 {
    public static function getattributes() {
        $v4166 = 1;
        return $v4166;
    }
    public static function getattributes_4168() {
        if (false) {
            yield;
        }
        $v4169 = 1;
        return $v4169;
    }
    public static function getclosureusedvariables() {
        $v4172 = 1;
        return $v4172;
    }
    public static function getclosureusedvariables_4174() {
        if (false) {
            yield;
        }
        $v4175 = 1;
        return $v4175;
    }
    public static function gettentativereturntype() {
        $v4178 = 1;
        return $v4178;
    }
    public static function gettentativereturntype_4180() {
        if (false) {
            yield;
        }
        $v4181 = 1;
        return $v4181;
    }
    public static function hasprototype() {
        $v4184 = 1;
        return $v4184;
    }
    public static function hasprototype_4186() {
        if (false) {
            yield;
        }
        $v4187 = 1;
        return $v4187;
    }
    public static function hastentativereturntype() {
        $v4190 = 1;
        return $v4190;
    }
    public static function hastentativereturntype_4192() {
        if (false) {
            yield;
        }
        $v4193 = 1;
        return $v4193;
    }
}
#[\AllowDynamicProperties]
class R63False_4195 {
    public function getattributes() {
        $v4197 = 1;
        return $v4197;
    }
    public function getattributes_4199() {
        if (false) {
            yield;
        }
        $v4200 = 1;
        return $v4200;
    }
    public function isenum() {
        $v4203 = 1;
        return $v4203;
    }
    public function isenum_4205() {
        if (false) {
            yield;
        }
        $v4206 = 1;
        return $v4206;
    }
    public function isreadonly() {
        $v4209 = 1;
        return $v4209;
    }
    public function isreadonly_4211() {
        if (false) {
            yield;
        }
        $v4212 = 1;
        return $v4212;
    }
}
#[\AllowDynamicProperties]
class R63True_4214 {
    public static function getattributes() {
        $v4216 = 1;
        return $v4216;
    }
    public static function getattributes_4218() {
        if (false) {
            yield;
        }
        $v4219 = 1;
        return $v4219;
    }
    public static function isenum() {
        $v4222 = 1;
        return $v4222;
    }
    public static function isenum_4224() {
        if (false) {
            yield;
        }
        $v4225 = 1;
        return $v4225;
    }
    public static function isreadonly() {
        $v4228 = 1;
        return $v4228;
    }
    public static function isreadonly_4230() {
        if (false) {
            yield;
        }
        $v4231 = 1;
        return $v4231;
    }
}
#[\AllowDynamicProperties]
class R64False_4233 {
    public function getattributes() {
        $v4235 = 1;
        return $v4235;
    }
    public function getattributes_4237() {
        if (false) {
            yield;
        }
        $v4238 = 1;
        return $v4238;
    }
    public function ispromoted() {
        $v4241 = 1;
        return $v4241;
    }
    public function ispromoted_4243() {
        if (false) {
            yield;
        }
        $v4244 = 1;
        return $v4244;
    }
}
#[\AllowDynamicProperties]
class R64True_4246 {
    public static function getattributes() {
        $v4248 = 1;
        return $v4248;
    }
    public static function getattributes_4250() {
        if (false) {
            yield;
        }
        $v4251 = 1;
        return $v4251;
    }
    public static function ispromoted() {
        $v4254 = 1;
        return $v4254;
    }
    public static function ispromoted_4256() {
        if (false) {
            yield;
        }
        $v4257 = 1;
        return $v4257;
    }
}
#[\AllowDynamicProperties]
class R65False_4259 {
    public function getattributes() {
        $v4261 = 1;
        return $v4261;
    }
    public function getattributes_4263() {
        if (false) {
            yield;
        }
        $v4264 = 1;
        return $v4264;
    }
    public function hasdefaultvalue() {
        $v4267 = 1;
        return $v4267;
    }
    public function hasdefaultvalue_4269() {
        if (false) {
            yield;
        }
        $v4270 = 1;
        return $v4270;
    }
    public function ispromoted() {
        $v4273 = 1;
        return $v4273;
    }
    public function ispromoted_4275() {
        if (false) {
            yield;
        }
        $v4276 = 1;
        return $v4276;
    }
    public function isreadonly() {
        $v4279 = 1;
        return $v4279;
    }
    public function isreadonly_4281() {
        if (false) {
            yield;
        }
        $v4282 = 1;
        return $v4282;
    }
}
#[\AllowDynamicProperties]
class R65True_4284 {
    public static function getattributes() {
        $v4286 = 1;
        return $v4286;
    }
    public static function getattributes_4288() {
        if (false) {
            yield;
        }
        $v4289 = 1;
        return $v4289;
    }
    public static function hasdefaultvalue() {
        $v4292 = 1;
        return $v4292;
    }
    public static function hasdefaultvalue_4294() {
        if (false) {
            yield;
        }
        $v4295 = 1;
        return $v4295;
    }
    public static function ispromoted() {
        $v4298 = 1;
        return $v4298;
    }
    public static function ispromoted_4300() {
        if (false) {
            yield;
        }
        $v4301 = 1;
        return $v4301;
    }
    public static function isreadonly() {
        $v4304 = 1;
        return $v4304;
    }
    public static function isreadonly_4306() {
        if (false) {
            yield;
        }
        $v4307 = 1;
        return $v4307;
    }
}
#[\AllowDynamicProperties]
class R66False_4309 {
    public function gettypes() {
        $v4311 = 1;
        return $v4311;
    }
    public function gettypes_4313() {
        if (false) {
            yield;
        }
        $v4314 = 1;
        return $v4314;
    }
}
#[\AllowDynamicProperties]
class R66True_4316 {
    public static function gettypes() {
        $v4318 = 1;
        return $v4318;
    }
    public static function gettypes_4320() {
        if (false) {
            yield;
        }
        $v4321 = 1;
        return $v4321;
    }
}
#[\AllowDynamicProperties]
class R67False_4323 {
    public function getcode() {
        $v4325 = 1;
        return $v4325;
    }
    public function getcode_4327() {
        if (false) {
            yield;
        }
        $v4328 = 1;
        return $v4328;
    }
    public function getfile() {
        $v4331 = 1;
        return $v4331;
    }
    public function getfile_4333() {
        if (false) {
            yield;
        }
        $v4334 = 1;
        return $v4334;
    }
    public function getline() {
        $v4337 = 1;
        return $v4337;
    }
    public function getline_4339() {
        if (false) {
            yield;
        }
        $v4340 = 1;
        return $v4340;
    }
    public function getmessage() {
        $v4343 = 1;
        return $v4343;
    }
    public function getmessage_4345() {
        if (false) {
            yield;
        }
        $v4346 = 1;
        return $v4346;
    }
    public function getprevious() {
        $v4349 = 1;
        return $v4349;
    }
    public function getprevious_4351() {
        if (false) {
            yield;
        }
        $v4352 = 1;
        return $v4352;
    }
    public function gettrace() {
        $v4355 = 1;
        return $v4355;
    }
    public function gettrace_4357() {
        if (false) {
            yield;
        }
        $v4358 = 1;
        return $v4358;
    }
    public function gettraceasstring() {
        $v4361 = 1;
        return $v4361;
    }
    public function gettraceasstring_4363() {
        if (false) {
            yield;
        }
        $v4364 = 1;
        return $v4364;
    }
}
#[\AllowDynamicProperties]
class R67True_4366 {
    public static function getcode() {
        $v4368 = 1;
        return $v4368;
    }
    public static function getcode_4370() {
        if (false) {
            yield;
        }
        $v4371 = 1;
        return $v4371;
    }
    public static function getfile() {
        $v4374 = 1;
        return $v4374;
    }
    public static function getfile_4376() {
        if (false) {
            yield;
        }
        $v4377 = 1;
        return $v4377;
    }
    public static function getline() {
        $v4380 = 1;
        return $v4380;
    }
    public static function getline_4382() {
        if (false) {
            yield;
        }
        $v4383 = 1;
        return $v4383;
    }
    public static function getmessage() {
        $v4386 = 1;
        return $v4386;
    }
    public static function getmessage_4388() {
        if (false) {
            yield;
        }
        $v4389 = 1;
        return $v4389;
    }
    public static function getprevious() {
        $v4392 = 1;
        return $v4392;
    }
    public static function getprevious_4394() {
        if (false) {
            yield;
        }
        $v4395 = 1;
        return $v4395;
    }
    public static function gettrace() {
        $v4398 = 1;
        return $v4398;
    }
    public static function gettrace_4400() {
        if (false) {
            yield;
        }
        $v4401 = 1;
        return $v4401;
    }
    public static function gettraceasstring() {
        $v4404 = 1;
        return $v4404;
    }
    public static function gettraceasstring_4406() {
        if (false) {
            yield;
        }
        $v4407 = 1;
        return $v4407;
    }
}
#[\AllowDynamicProperties]
class R68False_4409 {
    public function getcode() {
        $v4411 = 1;
        return $v4411;
    }
    public function getcode_4413() {
        if (false) {
            yield;
        }
        $v4414 = 1;
        return $v4414;
    }
    public function getfile() {
        $v4417 = 1;
        return $v4417;
    }
    public function getfile_4419() {
        if (false) {
            yield;
        }
        $v4420 = 1;
        return $v4420;
    }
    public function getline() {
        $v4423 = 1;
        return $v4423;
    }
    public function getline_4425() {
        if (false) {
            yield;
        }
        $v4426 = 1;
        return $v4426;
    }
    public function getmessage() {
        $v4429 = 1;
        return $v4429;
    }
    public function getmessage_4431() {
        if (false) {
            yield;
        }
        $v4432 = 1;
        return $v4432;
    }
    public function getprevious() {
        $v4435 = 1;
        return $v4435;
    }
    public function getprevious_4437() {
        if (false) {
            yield;
        }
        $v4438 = 1;
        return $v4438;
    }
    public function gettrace() {
        $v4441 = 1;
        return $v4441;
    }
    public function gettrace_4443() {
        if (false) {
            yield;
        }
        $v4444 = 1;
        return $v4444;
    }
    public function gettraceasstring() {
        $v4447 = 1;
        return $v4447;
    }
    public function gettraceasstring_4449() {
        if (false) {
            yield;
        }
        $v4450 = 1;
        return $v4450;
    }
}
#[\AllowDynamicProperties]
class R68True_4452 {
    public static function getcode() {
        $v4454 = 1;
        return $v4454;
    }
    public static function getcode_4456() {
        if (false) {
            yield;
        }
        $v4457 = 1;
        return $v4457;
    }
    public static function getfile() {
        $v4460 = 1;
        return $v4460;
    }
    public static function getfile_4462() {
        if (false) {
            yield;
        }
        $v4463 = 1;
        return $v4463;
    }
    public static function getline() {
        $v4466 = 1;
        return $v4466;
    }
    public static function getline_4468() {
        if (false) {
            yield;
        }
        $v4469 = 1;
        return $v4469;
    }
    public static function getmessage() {
        $v4472 = 1;
        return $v4472;
    }
    public static function getmessage_4474() {
        if (false) {
            yield;
        }
        $v4475 = 1;
        return $v4475;
    }
    public static function getprevious() {
        $v4478 = 1;
        return $v4478;
    }
    public static function getprevious_4480() {
        if (false) {
            yield;
        }
        $v4481 = 1;
        return $v4481;
    }
    public static function gettrace() {
        $v4484 = 1;
        return $v4484;
    }
    public static function gettrace_4486() {
        if (false) {
            yield;
        }
        $v4487 = 1;
        return $v4487;
    }
    public static function gettraceasstring() {
        $v4490 = 1;
        return $v4490;
    }
    public static function gettraceasstring_4492() {
        if (false) {
            yield;
        }
        $v4493 = 1;
        return $v4493;
    }
}
#[\AllowDynamicProperties]
class R69False_4495 {
    public function flock() {
        $v4497 = 1;
        return $v4497;
    }
    public function flock_4499() {
        if (false) {
            yield;
        }
        $v4500 = 1;
        return $v4500;
    }
    public function fscanf() {
        $v4503 = 1;
        return $v4503;
    }
    public function fscanf_4505() {
        if (false) {
            yield;
        }
        $v4506 = 1;
        return $v4506;
    }
}
#[\AllowDynamicProperties]
class R69True_4508 {
    public static function flock() {
        $v4510 = 1;
        return $v4510;
    }
    public static function flock_4512() {
        if (false) {
            yield;
        }
        $v4513 = 1;
        return $v4513;
    }
    public static function fscanf() {
        $v4516 = 1;
        return $v4516;
    }
    public static function fscanf_4518() {
        if (false) {
            yield;
        }
        $v4519 = 1;
        return $v4519;
    }
}
#[\AllowDynamicProperties]
class R70False_4521 {
    public function __serialize() {
        $v4523 = 1;
        return $v4523;
    }
    public function __serialize_4525() {
        if (false) {
            yield;
        }
        $v4526 = 1;
        return $v4526;
    }
    public function __unserialize_4528() {
        $v4529 = 1;
        return $v4529;
    }
    public function __unserialize_4531() {
        if (false) {
            yield;
        }
        $v4532 = 1;
        return $v4532;
    }
    public function fromarray() {
        $v4535 = 1;
        return $v4535;
    }
    public function fromarray_4537() {
        if (false) {
            yield;
        }
        $v4538 = 1;
        return $v4538;
    }
    public function getiterator() {
        $v4541 = 1;
        return $v4541;
    }
    public function getiterator_4543() {
        if (false) {
            yield;
        }
        $v4544 = 1;
        return $v4544;
    }
    public function jsonserialize() {
        $v4547 = 1;
        return $v4547;
    }
    public function jsonserialize_4549() {
        if (false) {
            yield;
        }
        $v4550 = 1;
        return $v4550;
    }
}
#[\AllowDynamicProperties]
class R70True_4552 {
    public static function __serialize_4553() {
        $v4554 = 1;
        return $v4554;
    }
    public static function __serialize_4556() {
        if (false) {
            yield;
        }
        $v4557 = 1;
        return $v4557;
    }
    public static function __unserialize_4559() {
        $v4560 = 1;
        return $v4560;
    }
    public static function __unserialize_4562() {
        if (false) {
            yield;
        }
        $v4563 = 1;
        return $v4563;
    }
    public static function fromarray() {
        $v4566 = 1;
        return $v4566;
    }
    public static function fromarray_4568() {
        if (false) {
            yield;
        }
        $v4569 = 1;
        return $v4569;
    }
    public static function getiterator() {
        $v4572 = 1;
        return $v4572;
    }
    public static function getiterator_4574() {
        if (false) {
            yield;
        }
        $v4575 = 1;
        return $v4575;
    }
    public static function jsonserialize() {
        $v4578 = 1;
        return $v4578;
    }
    public static function jsonserialize_4580() {
        if (false) {
            yield;
        }
        $v4581 = 1;
        return $v4581;
    }
}
#[\AllowDynamicProperties]
class R71False_4583 {
    public function flock() {
        $v4585 = 1;
        return $v4585;
    }
    public function flock_4587() {
        if (false) {
            yield;
        }
        $v4588 = 1;
        return $v4588;
    }
    public function fscanf() {
        $v4591 = 1;
        return $v4591;
    }
    public function fscanf_4593() {
        if (false) {
            yield;
        }
        $v4594 = 1;
        return $v4594;
    }
}
#[\AllowDynamicProperties]
class R71True_4596 {
    public static function flock() {
        $v4598 = 1;
        return $v4598;
    }
    public static function flock_4600() {
        if (false) {
            yield;
        }
        $v4601 = 1;
        return $v4601;
    }
    public static function fscanf() {
        $v4604 = 1;
        return $v4604;
    }
    public static function fscanf_4606() {
        if (false) {
            yield;
        }
        $v4607 = 1;
        return $v4607;
    }
}
#[\AllowDynamicProperties]
class R72False_4609 {
    public function getcode() {
        $v4611 = 1;
        return $v4611;
    }
    public function getcode_4613() {
        if (false) {
            yield;
        }
        $v4614 = 1;
        return $v4614;
    }
    public function getfile() {
        $v4617 = 1;
        return $v4617;
    }
    public function getfile_4619() {
        if (false) {
            yield;
        }
        $v4620 = 1;
        return $v4620;
    }
    public function getline() {
        $v4623 = 1;
        return $v4623;
    }
    public function getline_4625() {
        if (false) {
            yield;
        }
        $v4626 = 1;
        return $v4626;
    }
    public function getmessage() {
        $v4629 = 1;
        return $v4629;
    }
    public function getmessage_4631() {
        if (false) {
            yield;
        }
        $v4632 = 1;
        return $v4632;
    }
    public function getprevious() {
        $v4635 = 1;
        return $v4635;
    }
    public function getprevious_4637() {
        if (false) {
            yield;
        }
        $v4638 = 1;
        return $v4638;
    }
    public function gettrace() {
        $v4641 = 1;
        return $v4641;
    }
    public function gettrace_4643() {
        if (false) {
            yield;
        }
        $v4644 = 1;
        return $v4644;
    }
    public function gettraceasstring() {
        $v4647 = 1;
        return $v4647;
    }
    public function gettraceasstring_4649() {
        if (false) {
            yield;
        }
        $v4650 = 1;
        return $v4650;
    }
}
#[\AllowDynamicProperties]
class R72True_4652 {
    public static function getcode() {
        $v4654 = 1;
        return $v4654;
    }
    public static function getcode_4656() {
        if (false) {
            yield;
        }
        $v4657 = 1;
        return $v4657;
    }
    public static function getfile() {
        $v4660 = 1;
        return $v4660;
    }
    public static function getfile_4662() {
        if (false) {
            yield;
        }
        $v4663 = 1;
        return $v4663;
    }
    public static function getline() {
        $v4666 = 1;
        return $v4666;
    }
    public static function getline_4668() {
        if (false) {
            yield;
        }
        $v4669 = 1;
        return $v4669;
    }
    public static function getmessage() {
        $v4672 = 1;
        return $v4672;
    }
    public static function getmessage_4674() {
        if (false) {
            yield;
        }
        $v4675 = 1;
        return $v4675;
    }
    public static function getprevious() {
        $v4678 = 1;
        return $v4678;
    }
    public static function getprevious_4680() {
        if (false) {
            yield;
        }
        $v4681 = 1;
        return $v4681;
    }
    public static function gettrace() {
        $v4684 = 1;
        return $v4684;
    }
    public static function gettrace_4686() {
        if (false) {
            yield;
        }
        $v4687 = 1;
        return $v4687;
    }
    public static function gettraceasstring() {
        $v4690 = 1;
        return $v4690;
    }
    public static function gettraceasstring_4692() {
        if (false) {
            yield;
        }
        $v4693 = 1;
        return $v4693;
    }
}
#[\AllowDynamicProperties]
class R73False_4695 {
    public function getcode() {
        $v4697 = 1;
        return $v4697;
    }
    public function getcode_4699() {
        if (false) {
            yield;
        }
        $v4700 = 1;
        return $v4700;
    }
    public function getfile() {
        $v4703 = 1;
        return $v4703;
    }
    public function getfile_4705() {
        if (false) {
            yield;
        }
        $v4706 = 1;
        return $v4706;
    }
    public function getline() {
        $v4709 = 1;
        return $v4709;
    }
    public function getline_4711() {
        if (false) {
            yield;
        }
        $v4712 = 1;
        return $v4712;
    }
    public function getmessage() {
        $v4715 = 1;
        return $v4715;
    }
    public function getmessage_4717() {
        if (false) {
            yield;
        }
        $v4718 = 1;
        return $v4718;
    }
    public function getprevious() {
        $v4721 = 1;
        return $v4721;
    }
    public function getprevious_4723() {
        if (false) {
            yield;
        }
        $v4724 = 1;
        return $v4724;
    }
    public function gettrace() {
        $v4727 = 1;
        return $v4727;
    }
    public function gettrace_4729() {
        if (false) {
            yield;
        }
        $v4730 = 1;
        return $v4730;
    }
    public function gettraceasstring() {
        $v4733 = 1;
        return $v4733;
    }
    public function gettraceasstring_4735() {
        if (false) {
            yield;
        }
        $v4736 = 1;
        return $v4736;
    }
}
#[\AllowDynamicProperties]
class R73True_4738 {
    public static function getcode() {
        $v4740 = 1;
        return $v4740;
    }
    public static function getcode_4742() {
        if (false) {
            yield;
        }
        $v4743 = 1;
        return $v4743;
    }
    public static function getfile() {
        $v4746 = 1;
        return $v4746;
    }
    public static function getfile_4748() {
        if (false) {
            yield;
        }
        $v4749 = 1;
        return $v4749;
    }
    public static function getline() {
        $v4752 = 1;
        return $v4752;
    }
    public static function getline_4754() {
        if (false) {
            yield;
        }
        $v4755 = 1;
        return $v4755;
    }
    public static function getmessage() {
        $v4758 = 1;
        return $v4758;
    }
    public static function getmessage_4760() {
        if (false) {
            yield;
        }
        $v4761 = 1;
        return $v4761;
    }
    public static function getprevious() {
        $v4764 = 1;
        return $v4764;
    }
    public static function getprevious_4766() {
        if (false) {
            yield;
        }
        $v4767 = 1;
        return $v4767;
    }
    public static function gettrace() {
        $v4770 = 1;
        return $v4770;
    }
    public static function gettrace_4772() {
        if (false) {
            yield;
        }
        $v4773 = 1;
        return $v4773;
    }
    public static function gettraceasstring() {
        $v4776 = 1;
        return $v4776;
    }
    public static function gettraceasstring_4778() {
        if (false) {
            yield;
        }
        $v4779 = 1;
        return $v4779;
    }
}
#[\AllowDynamicProperties]
class R74False_4781 {
    public function getcode() {
        $v4783 = 1;
        return $v4783;
    }
    public function getcode_4785() {
        if (false) {
            yield;
        }
        $v4786 = 1;
        return $v4786;
    }
    public function getfile() {
        $v4789 = 1;
        return $v4789;
    }
    public function getfile_4791() {
        if (false) {
            yield;
        }
        $v4792 = 1;
        return $v4792;
    }
    public function getline() {
        $v4795 = 1;
        return $v4795;
    }
    public function getline_4797() {
        if (false) {
            yield;
        }
        $v4798 = 1;
        return $v4798;
    }
    public function getmessage() {
        $v4801 = 1;
        return $v4801;
    }
    public function getmessage_4803() {
        if (false) {
            yield;
        }
        $v4804 = 1;
        return $v4804;
    }
    public function getprevious() {
        $v4807 = 1;
        return $v4807;
    }
    public function getprevious_4809() {
        if (false) {
            yield;
        }
        $v4810 = 1;
        return $v4810;
    }
    public function gettrace() {
        $v4813 = 1;
        return $v4813;
    }
    public function gettrace_4815() {
        if (false) {
            yield;
        }
        $v4816 = 1;
        return $v4816;
    }
    public function gettraceasstring() {
        $v4819 = 1;
        return $v4819;
    }
    public function gettraceasstring_4821() {
        if (false) {
            yield;
        }
        $v4822 = 1;
        return $v4822;
    }
}
#[\AllowDynamicProperties]
class R74True_4824 {
    public static function getcode() {
        $v4826 = 1;
        return $v4826;
    }
    public static function getcode_4828() {
        if (false) {
            yield;
        }
        $v4829 = 1;
        return $v4829;
    }
    public static function getfile() {
        $v4832 = 1;
        return $v4832;
    }
    public static function getfile_4834() {
        if (false) {
            yield;
        }
        $v4835 = 1;
        return $v4835;
    }
    public static function getline() {
        $v4838 = 1;
        return $v4838;
    }
    public static function getline_4840() {
        if (false) {
            yield;
        }
        $v4841 = 1;
        return $v4841;
    }
    public static function getmessage() {
        $v4844 = 1;
        return $v4844;
    }
    public static function getmessage_4846() {
        if (false) {
            yield;
        }
        $v4847 = 1;
        return $v4847;
    }
    public static function getprevious() {
        $v4850 = 1;
        return $v4850;
    }
    public static function getprevious_4852() {
        if (false) {
            yield;
        }
        $v4853 = 1;
        return $v4853;
    }
    public static function gettrace() {
        $v4856 = 1;
        return $v4856;
    }
    public static function gettrace_4858() {
        if (false) {
            yield;
        }
        $v4859 = 1;
        return $v4859;
    }
    public static function gettraceasstring() {
        $v4862 = 1;
        return $v4862;
    }
    public static function gettraceasstring_4864() {
        if (false) {
            yield;
        }
        $v4865 = 1;
        return $v4865;
    }
}
#[\AllowDynamicProperties]
class R75False_4867 {
    public function getcode() {
        $v4869 = 1;
        return $v4869;
    }
    public function getcode_4871() {
        if (false) {
            yield;
        }
        $v4872 = 1;
        return $v4872;
    }
    public function getfile() {
        $v4875 = 1;
        return $v4875;
    }
    public function getfile_4877() {
        if (false) {
            yield;
        }
        $v4878 = 1;
        return $v4878;
    }
    public function getline() {
        $v4881 = 1;
        return $v4881;
    }
    public function getline_4883() {
        if (false) {
            yield;
        }
        $v4884 = 1;
        return $v4884;
    }
    public function getmessage() {
        $v4887 = 1;
        return $v4887;
    }
    public function getmessage_4889() {
        if (false) {
            yield;
        }
        $v4890 = 1;
        return $v4890;
    }
    public function getprevious() {
        $v4893 = 1;
        return $v4893;
    }
    public function getprevious_4895() {
        if (false) {
            yield;
        }
        $v4896 = 1;
        return $v4896;
    }
    public function gettrace() {
        $v4899 = 1;
        return $v4899;
    }
    public function gettrace_4901() {
        if (false) {
            yield;
        }
        $v4902 = 1;
        return $v4902;
    }
    public function gettraceasstring() {
        $v4905 = 1;
        return $v4905;
    }
    public function gettraceasstring_4907() {
        if (false) {
            yield;
        }
        $v4908 = 1;
        return $v4908;
    }
}
#[\AllowDynamicProperties]
class R75True_4910 {
    public static function getcode() {
        $v4912 = 1;
        return $v4912;
    }
    public static function getcode_4914() {
        if (false) {
            yield;
        }
        $v4915 = 1;
        return $v4915;
    }
    public static function getfile() {
        $v4918 = 1;
        return $v4918;
    }
    public static function getfile_4920() {
        if (false) {
            yield;
        }
        $v4921 = 1;
        return $v4921;
    }
    public static function getline() {
        $v4924 = 1;
        return $v4924;
    }
    public static function getline_4926() {
        if (false) {
            yield;
        }
        $v4927 = 1;
        return $v4927;
    }
    public static function getmessage() {
        $v4930 = 1;
        return $v4930;
    }
    public static function getmessage_4932() {
        if (false) {
            yield;
        }
        $v4933 = 1;
        return $v4933;
    }
    public static function getprevious() {
        $v4936 = 1;
        return $v4936;
    }
    public static function getprevious_4938() {
        if (false) {
            yield;
        }
        $v4939 = 1;
        return $v4939;
    }
    public static function gettrace() {
        $v4942 = 1;
        return $v4942;
    }
    public static function gettrace_4944() {
        if (false) {
            yield;
        }
        $v4945 = 1;
        return $v4945;
    }
    public static function gettraceasstring() {
        $v4948 = 1;
        return $v4948;
    }
    public static function gettraceasstring_4950() {
        if (false) {
            yield;
        }
        $v4951 = 1;
        return $v4951;
    }
}
#[\AllowDynamicProperties]
class R76False_4953 {
    public function getcode() {
        $v4955 = 1;
        return $v4955;
    }
    public function getcode_4957() {
        if (false) {
            yield;
        }
        $v4958 = 1;
        return $v4958;
    }
    public function getfile() {
        $v4961 = 1;
        return $v4961;
    }
    public function getfile_4963() {
        if (false) {
            yield;
        }
        $v4964 = 1;
        return $v4964;
    }
    public function getline() {
        $v4967 = 1;
        return $v4967;
    }
    public function getline_4969() {
        if (false) {
            yield;
        }
        $v4970 = 1;
        return $v4970;
    }
    public function getmessage() {
        $v4973 = 1;
        return $v4973;
    }
    public function getmessage_4975() {
        if (false) {
            yield;
        }
        $v4976 = 1;
        return $v4976;
    }
    public function getprevious() {
        $v4979 = 1;
        return $v4979;
    }
    public function getprevious_4981() {
        if (false) {
            yield;
        }
        $v4982 = 1;
        return $v4982;
    }
    public function gettrace() {
        $v4985 = 1;
        return $v4985;
    }
    public function gettrace_4987() {
        if (false) {
            yield;
        }
        $v4988 = 1;
        return $v4988;
    }
    public function gettraceasstring() {
        $v4991 = 1;
        return $v4991;
    }
    public function gettraceasstring_4993() {
        if (false) {
            yield;
        }
        $v4994 = 1;
        return $v4994;
    }
}
#[\AllowDynamicProperties]
class R76True_4996 {
    public static function getcode() {
        $v4998 = 1;
        return $v4998;
    }
    public static function getcode_5000() {
        if (false) {
            yield;
        }
        $v5001 = 1;
        return $v5001;
    }
    public static function getfile() {
        $v5004 = 1;
        return $v5004;
    }
    public static function getfile_5006() {
        if (false) {
            yield;
        }
        $v5007 = 1;
        return $v5007;
    }
    public static function getline() {
        $v5010 = 1;
        return $v5010;
    }
    public static function getline_5012() {
        if (false) {
            yield;
        }
        $v5013 = 1;
        return $v5013;
    }
    public static function getmessage() {
        $v5016 = 1;
        return $v5016;
    }
    public static function getmessage_5018() {
        if (false) {
            yield;
        }
        $v5019 = 1;
        return $v5019;
    }
    public static function getprevious() {
        $v5022 = 1;
        return $v5022;
    }
    public static function getprevious_5024() {
        if (false) {
            yield;
        }
        $v5025 = 1;
        return $v5025;
    }
    public static function gettrace() {
        $v5028 = 1;
        return $v5028;
    }
    public static function gettrace_5030() {
        if (false) {
            yield;
        }
        $v5031 = 1;
        return $v5031;
    }
    public static function gettraceasstring() {
        $v5034 = 1;
        return $v5034;
    }
    public static function gettraceasstring_5036() {
        if (false) {
            yield;
        }
        $v5037 = 1;
        return $v5037;
    }
}
#[\AllowDynamicProperties]
class R77False_5039 {
    public function open() {
        $v5041 = 1;
        return $v5041;
    }
    public function open_5043() {
        if (false) {
            yield;
        }
        $v5044 = 1;
        return $v5044;
    }
    public function xml() {
        $v5047 = 1;
        return $v5047;
    }
    public function xml_5049() {
        if (false) {
            yield;
        }
        $v5050 = 1;
        return $v5050;
    }
}
#[\AllowDynamicProperties]
class R77True_5052 {
    public static function open() {
        $v5054 = 1;
        return $v5054;
    }
    public static function open_5056() {
        if (false) {
            yield;
        }
        $v5057 = 1;
        return $v5057;
    }
    public static function xml() {
        $v5060 = 1;
        return $v5060;
    }
    public static function xml_5062() {
        if (false) {
            yield;
        }
        $v5063 = 1;
        return $v5063;
    }
}
