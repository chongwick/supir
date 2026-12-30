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
class baz {
    public $zoo = 'baz::zoo';
}
$v1 = "*** Testing natcasesort() : usage variation ***\n";
echo $v1;
$v70 = PHP_INT_MIN;
$v71 = PHP_INT_MAX;
$v72 = (-1);
$v73 = 0;
$v74 = 1;
$v75 = [$v70, $v71, $v72, $v73, $v74];
foreach ($v75 as $v77) {
    $v78 = '\\d';
    $v79 = '123';
    $v80 = mb_split($v78, $v79, $v77);
    $v81 = var_dump($v80);
}
$v3 = 11;
$v4 = (-11);
$v5 = 21;
$v6 = (-21);
$v7 = 31;
$v8 = (-31);
$v9 = (-4503599627370496);
$v10 = 41;
$v11 = (-41);
$v12 = [$v3, $v4, $v5, $v6, $v7, $v8, $v9, $v10, $v11];
$v13 = 10.5;
$v14 = (-10.5);
$v15 = 1050.0;
$v16 = 0.106;
$v17 = 0.5;
$v18 = 0.01;
$v19 = (-0.1);
$v20 = [$v13, $v14, $v15, $v16, $v17, $v18, $v19];
$v21 = 0.0001;
$v22 = 0.0021;
$v23 = (-0.01);
$v24 = (-1);
$v25 = 0;
$v26 = 0.09;
$v27 = 2;
$v28 = (-0.9);
$v29 = 0.106;
$v30 = (-0.106);
$v31 = 33;
$v32 = [$v21, $v22, $v23, $v24, $v25, $v26, $v27, $v28, $v29, $v30, $v31];
$v33 = 2147483647;
$v34 = 2147483648;
$v35 = (-2147483647);
$v36 = (-2147483648);
$v37 = 0;
$v38 = 0;
$v39 = (-2147483649);
$v40 = [$v33, $v34, $v35, $v36, $v37, $v38, $v39];
$v41 = [$v12, $v20, $v32, $v40];
$v42 = 1;
foreach ($v41 as $v44) {
    $v66 = '\\d';
    $v67 = '123';
    $v68 = mb_split($v66, $v67, $v44);
    $v69 = var_dump($v68);
}
$v50 = 'Done';
echo $v50;
