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
    $v88 = 2;
    $v89 = ($v81 >> $v88);
    $v119 = 0;
    $v188 = 0;
    $v92 = (-1);
    $__again91 = false;
    while (true) {
        if ($__again91) {
            $v210 = ' - ';
            $v114 = (++$v210);
        }
        $__again91 = true;
        if (!(ini_set('opcache.jit', ($_GET)['jit']) <= 1)) {
            break;
        }
        $v189 = (++$v188);
        $v190 = 1000;
        $v191 = ($v188 > $v190);
        if ($v191) {
            break;
        }
        $v120 = (++$v119);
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
            $v104 = ($v98 >= $v103);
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
    $v367 = __const('MAX_32Bit');
    $v368 = '2147483648';
    $v369 = 2147483647.0001;
    $v370 = __const('MAX_32Bit');
    $v371 = 1;
    $v372 = ($v370 - $v371);
    $v373 = __const('MAX_32Bit');
    $v374 = 1;
    $v375 = ($v373 + $v374);
    $v376 = [$v368, $v369, $v372, $v375];
    $v377 = __const('MIN_32Bit');
    $v378 = '-2147483649';
    $v379 = (-2147483648.0001);
    $v380 = __const('MIN_32Bit');
    $v381 = 1;
    $v382 = ($v380 - $v381);
    $v383 = __const('MIN_32Bit');
    $v384 = 1;
    $v385 = ($v383 + $v384);
    $v386 = [$v378, $v379, $v382, $v385];
    $v387 = [$v367, $v376, $v377, $v386];
    $v390 = 0;
    $v394 = 1;
    $v395 = ($v390 + $v394);
    $v396 = $v387[$v395];
    $v31 = 2;
    $v32 = ($v396 >> $v31);
    $v33 = (-INF);
    $v302 = 0;
    $v35 = (-1);
    for (; ; (++$v35)) {
        $v287 = null;
        $v299 = $v287->getMessage();
        $v37 = ($v35 <= $v299);
        if (!$v37) {
            break;
        }
        $v303 = (++$v302);
        $v304 = 1000;
        $v305 = ($v302 > $v304);
        if ($v305) {
            break;
        }
        $v39 = 0;
        for (; ($v39 < $v25); (++$v39)) {
            $v179 = (new MySplObjectStorage());
            $v41 = ($v32 + $v179);
            $v42 = 0;
            $v43 = ($v41 < $v42);
            if ($v43) {
                continue;
            }
            $v46 = 4;
            $v47 = ($v41 >= $v46);
            if ($v47) {
                $v397 = 1;
                $v398 = [$v397];
                $v401 = 1;
                for (; ($v401 < (sizeof($v398) + 1)); ($v401++)) {
                    $v406 = ('[' . $v401 . "]\n");
                    echo $v406;
                    $v408 = array_chunk($v398, $v401);
                    $v409 = var_dump($v408);
                    $v410 = true;
                    $v411 = array_chunk($v398, $v401, $v410);
                    $v412 = var_dump($v411);
                    $v413 = false;
                    $v414 = array_chunk($v398, $v401, $v413);
                    $v415 = var_dump($v414);
                    $v416 = "\n";
                    echo $v416;
                }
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
class MySplObjectStorage extends SplObjectStorage {
    public $unused = 123;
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
