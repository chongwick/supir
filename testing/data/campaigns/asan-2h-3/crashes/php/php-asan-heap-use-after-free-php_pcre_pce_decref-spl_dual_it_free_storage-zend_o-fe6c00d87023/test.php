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
$v1 = "*** Testing asort() :usage variations  ***\n";
echo $v1;
$v3 = 100;
$v4 = 33;
$v5 = 555;
$value1 = $v3;
$value2 = $v4;
$value3 = $v5;
$v6 = (array( 1 => &$value1 , 2 => &$value2, 3 => &$value3));
$v3 = $value1 ?? null;
$v4 = $value2 ?? null;
$v5 = $value3 ?? null;
$v7 = "\n-- Testing asort() by supplying reference variable array, 'flag' value is default --\n";
echo $v7;
$v9 = $v6;
$v10 = asort($v9);
$v11 = var_dump($v10);
$v12 = var_dump($v9);
$v13 = "\n-- Testing asort() by supplying reference variable array, 'flag' = SORT_REGULAR --\n";
echo $v13;
$v9 = &$v6;
$v16 = SORT_REGULAR;
$v17 = asort($v9, $v16);
$v18 = var_dump($v17);
$v19 = var_dump($v9);
$v20 = "\n-- Testing asort() by supplying reference variable array, 'flag' = SORT_NUMERIC --\n";
echo $v20;
$v9 = &$v6;
try {
    $v37 = (new SplPriorityQueue());
    $v38 = 0;
    $v39 = 0;
    $v40 = $v37->insert($v38, $v39);
    $v30 = $v40;
    $v31 = null;
    $v32 = 'test';
    $v33 = __assert($v31, $v32);
}
finally {
    $v35 = null;
    $v41 = 'foo';
    $v42 = 'bar';
    $v43 = 'baz';
    $v44 = [$v41, $v42, $v43];
    $v45 = (new ArrayIterator($v44));
    $v46 = '/f/';
    $v47 = (new RegexIterator($v45, $v46));
    $v36 = $v47;
}
$v23 = SORT_NUMERIC;
$v24 = asort($v9, $v23);
$v25 = var_dump($v24);
$v26 = var_dump($v9);
$v27 = null;
echo $v27;
