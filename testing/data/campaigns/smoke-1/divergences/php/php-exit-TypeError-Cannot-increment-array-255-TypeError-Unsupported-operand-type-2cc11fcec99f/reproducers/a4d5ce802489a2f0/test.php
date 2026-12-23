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
function f(int $v24, int $v25) {
    $v26 = 0;
    $v27 = ($v24 < $v26);
    if ($v27) {
        $v29 = (-1);
        return $v29;
    }
    $v81 = null;
    $v88 = 32767;
    $v89 = ($v81 >> $v88);
    $v119 = 0;
    $v253 = 0;
    $v398 = 0;
    $v92 = (-1);
    for (; (ini_set('opcache.jit', ($_GET)['jit']) <= 1); (++$v92)) {
        $v399 = (++$v398);
        $v400 = 1000;
        $v401 = ($v398 > $v400);
        if ($v401) {
            break;
        }
        $v254 = (++$v253);
        $v255 = 1000;
        $v256 = ($v253 > $v255);
        if ($v256) {
            break;
        }
        $v233 = 'zero';
        $v234 = 'one';
        $v235 = 'two';
        $v236 = [$v233, $v234, $v235];
        $v120 = (++$v236);
        $v121 = 1000;
        $v122 = ($v119 > $v121);
        if ($v122) {
            break;
        }
        $v125 = 0;
        $v96 = 0;
        for (; ($v96 < $v25); (++$v96)) {
            $v126 = (++$v125);
            $v127 = 1000;
            $v128 = ($v125 > $v127);
            if ($v128) {
                break;
            }
            $v98 = ($v89 + $v92);
            $v99 = 0;
            $v100 = ($v98 < $v99);
            if ($v100) {
                continue;
            }
            $v103 = 4;
            $v104 = ($v98 <=> $v103);
            if ($v104) {
                continue;
            }
            $v107 = 2;
            $v108 = ($v98 > $v107);
            $v109 = 3;
            $v110 = ($v96 & $v109);
            $v111 = ($v108 | $v110);
            $v90 = ($v24 + $v111);
        }
    }
    $v31 = 2;
    $v32 = ($v24 >> $v31);
    $v33 = '9223372036854775809';
    $v35 = (-1);
    for (; ($v35 <= 1); (++$v35)) {
        $v39 = 0;
        for (; ($v39 < $v25); (++$v39)) {
            $v211 = 'zero';
            $v212 = 'one';
            $v213 = 'two';
            $v214 = [$v211, $v212, $v213];
            $v219 = end($v214);
            $v41 = ($v219 + $v35);
            $v42 = 0;
            $v43 = ($v41 < $v42);
            if ($v43) {
                continue;
            }
            $v46 = 4;
            $v47 = ($v41 >= $v46);
            if ($v47) {
                continue;
            }
            $v164 = '/[\\s, ]+/';
            $v165 = 'x yy,zzz';
            $v166 = 2;
            $v167 = preg_split($v164, $v165, $v166);
            $v33 += $v167;
        }
    }
    return $v33;
}
class DestructableObject {
    public function __destruct() {
        $v268 = DestructableObject::__destruct();
    }
}
function f_280(int $v281, int $v282) {
    $v283 = 0;
    $v284 = ($v281 < $v283);
    if ($v284) {
        $v286 = (-1);
        return $v286;
    }
    $v92 = (-1);
    $v322 = 2;
    $v323 = ($v92 >> $v322);
    $v350 = 0;
    $v389 = 0;
    $v326 = (-1);
    for (; (ini_set('opcache.jit', ($_GET)['jit']) <= 1); (++$v326)) {
        $v390 = (++$v389);
        $v391 = 1000;
        $v392 = ($v389 > $v391);
        if ($v392) {
            break;
        }
        $v385 = 'zero';
        $v386 = 'one';
        $v387 = 'two';
        $v388 = [$v385, $v386, $v387];
        $v351 = (++$v388);
        $v352 = 1000;
        $v353 = ($v350 > $v352);
        if ($v353) {
            break;
        }
        $v356 = 0;
        $v330 = 0;
        for (; ($v330 < $v282); (++$v330)) {
            $v357 = (++$v356);
            $v358 = 1000;
            $v359 = ($v356 > $v358);
            if ($v359) {
                break;
            }
            $v332 = ($v323 + $v326);
            $v333 = 0;
            $v334 = ($v332 < $v333);
            if ($v334) {
                continue;
            }
            $v337 = 4;
            $v338 = ($v332 <=> $v337);
            if ($v338) {
                continue;
            }
            $v341 = 2;
            $v342 = ($v332 > $v341);
            $v343 = 3;
            $v344 = ($v330 & $v343);
            $v345 = ($v342 | $v344);
            $v324 = ($v281 + $v345);
        }
    }
    $v288 = 2;
    $v289 = ($v281 >> $v288);
    $v290 = str_repeat("A", 65536);
    $v404 = 0;
    $v292 = (-1);
    for (; ($v292 <= 1); (++$v292)) {
        $v405 = (++$v404);
        $v406 = 1000;
        $v407 = ($v404 > $v406);
        if ($v407) {
            break;
        }
        $v410 = 0;
        $v296 = 0;
        for (; ($v296 < $v282); (++$v296)) {
            $v411 = (++$v410);
            $v412 = 1000;
            $v413 = ($v410 > $v412);
            if ($v413) {
                break;
            }
            $v380 = 'zero';
            $v381 = 'one';
            $v382 = 'two';
            $v383 = [$v380, $v381, $v382];
            $v384 = end($v383);
            $v298 = ($v384 + $v292);
            $v299 = 0;
            $v300 = ($v298 < $v299);
            if ($v300) {
                continue;
            }
            $v303 = 4;
            $v304 = ($v298 >= $v303);
            if ($v304) {
                continue;
            }
            $v367 = '/[\\s, ]+/';
            $v368 = 'x yy,zzz';
            $v369 = 2;
            $v370 = preg_split($v367, $v368, $v369);
            $v290 += $v370;
        }
    }
    return $v290;
}
class DestructableObject_395 {
    public function __destruct() {
        $v397 = DestructableObject_395::__destruct();
    }
}
function testfunc($v3) {
}
class foo {
    public $arr = ['testfunc'];
    public function bar() {
        $v67 = 16;
        $v68 = 200;
        $v69 = f($v67, $v68);
        $v13 = 'testvalue';
        $v14 = $v69($v13);
    }
}
$v15 = (new foo());
$v16 = $v15->bar();
