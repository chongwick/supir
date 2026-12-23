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
while ((true xor true)) {
    break;
}

while ((true xor false)) {
    break;
}

while ((true xor [])) {
    break;
}

while ((true xor 'abc')) {
    break;
}

while ((true xor (-1))) {
    break;
}

while ((true xor 100)) {
    break;
}

while ((false xor PHP_INT_MAX)) {
    break;
}

while ((false xor PHP_INT_MIN)) {
    break;
}

while ((false xor PHP_FLOAT_MAX)) {
    break;
}

while ((false xor PHP_FLOAT_EPSILON)) {
    break;
}

while ((false xor NAN)) {
    break;
}

while ((false xor INF)) {
    break;
}

while ((false xor (-INF))) {
    break;
}

while ((false xor (-0.0))) {
    break;
}

while ((false xor '')) {
    break;
}

while ((false xor str_repeat("A", 65536))) {
    break;
}

while ((false xor null)) {
    break;
}

while ((false xor true)) {
    break;
}

while ((false xor false)) {
    break;
}

while ((false xor [])) {
    break;
}

while ((false xor 'abc')) {
    break;
}

while ((false xor (-1))) {
    break;
}

while ((false xor 100)) {
    break;
}

while (([] xor PHP_INT_MAX)) {
    break;
}

while (([] xor PHP_INT_MIN)) {
    break;
}

while (([] xor PHP_FLOAT_MAX)) {
    break;
}

while (([] xor PHP_FLOAT_EPSILON)) {
    break;
}

while (([] xor NAN)) {
    break;
}

while (([] xor INF)) {
    break;
}

while (([] xor (-INF))) {
    break;
}

while (([] xor (-0.0))) {
    break;
}

while (([] xor '')) {
    break;
}

while (([] xor str_repeat("A", 65536))) {
    break;
}

while (([] xor null)) {
    break;
}

while (([] xor true)) {
    break;
}

while (([] xor false)) {
    break;
}

while (([] xor [])) {
    break;
}

while (([] xor 'abc')) {
    break;
}

while (([] xor (-1))) {
    break;
}

while (([] xor 100)) {
    break;
}

while (('abc' xor PHP_INT_MAX)) {
    break;
}

while (('abc' xor PHP_INT_MIN)) {
    break;
}

while (('abc' xor PHP_FLOAT_MAX)) {
    break;
}

while (('abc' xor PHP_FLOAT_EPSILON)) {
    break;
}

while (('abc' xor NAN)) {
    break;
}

while (('abc' xor INF)) {
    break;
}

while (('abc' xor (-INF))) {
    break;
}

while (('abc' xor (-0.0))) {
    break;
}

while (('abc' xor '')) {
    break;
}

while (('abc' xor str_repeat("A", 65536))) {
    break;
}

while (('abc' xor null)) {
    break;
}

while (('abc' xor true)) {
    break;
}

while (('abc' xor false)) {
    break;
}

while (('abc' xor [])) {
    break;
}

while (('abc' xor 'abc')) {
    break;
}

while (('abc' xor (-1))) {
    break;
}

while (('abc' xor 100)) {
    break;
}

while (((-1) xor PHP_INT_MAX)) {
    break;
}

while (((-1) xor PHP_INT_MIN)) {
    break;
}

while (((-1) xor PHP_FLOAT_MAX)) {
    break;
}
