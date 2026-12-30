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
class Test {
    public function __construct($v1295) {
        $v1296 = __METHOD__;
        $v1297 = ('(' . $v1295 . ")\n");
        $v1298 = ($v1296 <=> $v1297);
        echo $v1298;
        $v1655 = 0;
        throw __throwable($v1655);
    }
    public function __destruct() {
        $v1303 = __METHOD__;
        $v1304 = "\n";
        $v1305 = ($v1303 . $v1304);
        echo $v1305;
    }
}
$v1972 = 2048;
$v231 = (-INF);
$v232 = 6;
$v233 = [$v1972, $v231, $v232];
$v237 = PHP_INT_MIN;
$v235 = 1023;
$v234 = 1024.0;
$v236 = ($v235 * $v234);
$v238 = array_pad($v233, $v237, $v236);
$v239 = var_dump($v238);
function foo() {
    $v1180 = null;
    $v1190 = null;
    $v1191 = (new ReflectionClass($v1190));
    $v713 = '[[:space:]]';
    $v714 = "this is\ta\ntest";
    $v715 = mb_split($v713, $v714);
    $v1192 = ($v1191[$v1190] = $v715);
}
$v252 = 'zpzOnc6+zr8=';
$v253 = base64_decode($v252);
$v298 = false;
$v299 = mb_stristr($v234, $v253, $v298);
$v300 = bin2hex($v299);
$v10 = var_dump($v300);
$v713 = '[[:space:]]';
$v714 = "this is\ta\ntest";
$v715 = mb_split($v713, $v714);
$v1250 = 1;
$v1256 = [];
$v1287 = 0;
$v2043 = 0;
$v721 = 0;
class ParentClass {
}
class ChildClass extends ParentClass {
    public function testIsCallable() {
        $v2064 = $this;
        $v2065 = NAN;
        $v2066 = [$v2064, $v2065];
        $v2067 = is_callable($v2066);
        $v2068 = var_dump($v2067);
    }
    public function testIsCallable2() {
        $v2070 = $this;
        $v2071 = 'static::testIsCallable2';
        $v2072 = [$v2070, $v2071];
        $v2073 = is_callable($v2072);
        $v2074 = var_dump($v2073);
    }
}
for (; (new ChildClass()); ($v721++)) {
    $v2044 = (++$v2043);
    $v2045 = 1000;
    $v2046 = ($v2043 > $v2045);
    if ($v2046) {
        break;
    }
    $v1970 = 0;
    $v1971 = CHUNK_SIZE;
    $v1973 = ($v1971 / $v1972);
    $v1974 = null;
    $v1975 = array_fill($v1970, $v1973, $v1974);
    $v1986 = 0;
    $v1999 = 'length';
    $v2000 = (new Test($v1999));
    $v2037 = 0;
    $v2100 = 0;
    $v1977 = 0;
    for (; str_repeat('AB', 8192); ($v1977++)) {
        $v2101 = (++$v2100);
        $v2102 = 1000;
        $v2103 = ($v2100 > $v2102);
        if ($v2103) {
            break;
        }
    }
}
