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
$v4 = null;
$v1 = false;
if ($v1) {
    for (; (($v4 = null))->foo($v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (($v4 = null))($v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (new (__newable(($v4 = null)))($v4)); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; sort(null); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (isset($v4) && (($v4 = null)) !== null); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; empty(null); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (@null); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (${__str(null)} ?? null); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (${__str(($v4 = null))} = $v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; ('' . ($v4 = null) . $v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (($v4 = null) ? $v4 : $v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; [($v4 = null), [$v4]]; ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (!true); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (~true); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (-true); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (+true); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((int) true); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((float) true); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((string) true); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((bool) true); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((array) true); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((object) true); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; [($v4 = true) => $v4]; ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; [__key([($v4 = true)]) => $v4]; ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; [__key((($v4 = true) + $v4)) => $v4]; ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (($v4 = true))[$v4]; ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((true)->x); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((true)?->x); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; ((($v4 = true))->{$v4}); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (__classname(true))::$x; ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (__classname(true))::x; ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; __const((__classname(($v4 = true))) . '::' . $v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; __prop_store(($v4 = true), 'x', $v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; __prop_store(($v4 = true), $v4, $v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; ((__classname(($v4 = true)))::$x = ((__classname(($v4 = true)))::$x && $v4)); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; $v4; ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (($v4 = true))->foo($v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (($v4 = true))($v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (new (__newable(($v4 = true)))($v4)); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; sort(true); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (isset($v4) && (($v4 = true)) !== null); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; empty(true); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (@true); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (${__str(true)} ?? null); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (${__str(($v4 = true))} = $v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; ('' . ($v4 = true) . $v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; (($v4 = true) ? $v4 : $v4); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; [($v4 = true), [$v4]]; ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (!false); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (~false); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (-false); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; (+false); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((int) false); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((float) false); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((string) false); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((bool) false); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((array) false); ) {
        break;
    }
}

$v1 = false;
if ($v1) {
    for (; ((object) false); ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; [($v4 = false) => $v4]; ) {
        break;
    }
}

$v4 = null;
$v1 = false;
if ($v1) {
    for (; [__key([($v4 = false)]) => $v4]; ) {
        break;
    }
}
