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
        $v187 = 16;
        $v188 = 200;
        $v189 = f($v187, $v188);
        $v147 = 'testvalue';
        $v148 = $v189($v147);
        $v29 = (-1);
        return $v29;
    }
    $v81 = null;
    $v88 = 2;
    $v89 = ($v81 >> $v88);
    $v119 = 0;
    $v268 = 0;
    $v92 = (-1);
    for (; (ini_set('opcache.jit', ($_GET)['jit']) <= 1); (++$v92)) {
        $v269 = (++$v268);
        $v270 = 1000;
        $v271 = ($v268 > $v270);
        if ($v271) {
            break;
        }
        $v120 = (++$v119);
        $v247 = 'DateTime';
        $v248 = (new ReflectionClass($v247));
        $v255 = 'ATOM';
        $v256 = $v248->getReflectionConstant($v255);
        $v257 = $v256->getAttributes();
        $v122 = ($v119 > $v257);
        if ($v122) {
            $v285 = null;
            $v292 = 2;
            $v293 = ($v285 >> $v292);
            $v391 = 0;
            $v296 = (-1);
            for (; ($v296 <= 1); (++$v296)) {
                $v392 = (++$v391);
                $v393 = 1000;
                $v394 = ($v391 > $v393);
                if ($v394) {
                    break;
                }
                break;
                $v397 = 0;
                $v300 = 0;
                for (; ($v300 < $v25); (++$v300)) {
                    $v398 = (++$v397);
                    $v399 = 1000;
                    $v400 = ($v397 > $v399);
                    if ($v400) {
                        break;
                    }
                    $v302 = ($v293 + $v296);
                    $v303 = 0;
                    $v304 = ($v302 < $v303);
                    if ($v304) {
                        continue;
                    }
                    $v307 = 4;
                    $v308 = ($v302 >= $v307);
                    if ($v308) {
                        continue;
                    }
                    $v311 = 2;
                    $v312 = ($v302 > $v311);
                    $v313 = 3;
                    $v314 = ($v300 & $v313);
                    $v315 = ($v312 | $v314);
                    $v294 = ($v120 + $v315);
                }
            }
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
    $v31 = 2;
    $v32 = ($v24 >> $v31);
    $v33 = (-INF);
    $v35 = (-1);
    for (; ($v35 <= 1); (++$v35)) {
        $v39 = 0;
        for (; ($v39 < $v25); (++$v39)) {
            $v41 = ($v32 + $v35);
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
            $v50 = 2;
            $v51 = ($v41 > $v50);
            $v52 = 3;
            $v53 = ($v39 & $v52);
            $v54 = ($v51 | $v53);
            $v33 += $v54;
        }
    }
    return $v33;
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
