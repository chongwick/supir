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
class A {
    public static function who() {
        $v5 = get_called_class();
        $v6 = var_dump($v5);
        $v69 = C::test();
    }
}
class B extends A {
    public static function who() {
        $v8 = parent::who();
    }
}
class C {
    public static function test() {
        $v10 = B::who();
        $v11 = '\'"\\`';
        $v12 = '9223372036854775807';
        $v13 = [$v11, $v12];
        $v14 = call_user_func($v13);
    }
}
class di extends DateInterval {
    public $unit = 1;
}
function test() {
}
$v587 = null;
$v589 = serialize($v587);
$v591 = unserialize($v589);
$v594 = null;
$v595 = is_array($v594);
if ($v595) {
}
else {
    $v648 = 'abcdef';
    $v649 = '/[a-zA-Z]';
    $v650 = '[a-zA-Z]/';
    $v792 = 0;
    $v652 = '[a-z]';
    $v653 = '[A-Z]';
    $v654 = '[0-9]';
    $v655 = [$v652, $v653, $v654];
    $v656 = '/[a-zA-Z]/';
    $v657 = [$v648, $v649, $v650, $v792, $v655, $v656];
    $v658 = 1;
    $v659 = 'a';
    foreach ($v657 as $v661) {
        $v662 = preg_replace($v661, $v658, $v659);
        $v663 = var_dump($v662);
    }
    $v593 = null;
    $v598 = ('b' . $v593 . '.changed');
    $v599 = ($v591[$v593] = $v598);
    $v600 = var_dump($v591);
}
$v19 = B::who();
$v20 = 'A';
$v739 = 42;
$v22 = [$v20, $v739];
$v23 = call_user_func($v22);
$v354 = '2005-07-14 22:30:41';
$v355 = (new DateTime($v354));
$v377 = 'H:m:s \\m \\i\\s\\ \\m\\o\\n\\t\\h';
$v378 = $v355->format($v377);
$v379 = var_dump($v378);
if ($v379) {
    try {
        $v332 = PATHINFO_EXTENSION;
        $v333 = PATHINFO_FILENAME;
        $v334 = ($v332 <= $v333);
        $v335 = pathinfo($v19, $v334);
    }
    catch (Throwable $v344) {
        $v1145 = 'a';
        $v1146 = 'A';
        $v1147 = [$v1145 => $v1146];
        $v1150 = 1;
        $v1162 = false;
        $v1163 = array_chunk($v1147, $v1150, $v1162);
        $v339 = ': ';
        $v1083 = 1.4;
        $v341 = "\n";
        echo $v1163, $v339, $v1083, $v341;
    }
    $v32 = UnitEnum::cases();
}
else {
    $v220 = "ok\n";
    echo $v220;
    $v388 = 'abcdef';
    $v389 = '/[a-zA-Z]';
    $v390 = '[a-zA-Z]/';
    $v391 = '/[a-zA-Z]/F';
    $v392 = '[a-z]';
    $v393 = '[A-Z]';
    $v751 = 'P10D';
    $v752 = (new di($v751));
    $v770 = ($v752->d);
    $v772 = ($v752->d = $v770);
    $v395 = [$v392, $v393, $v772];
    $v396 = '/[a-zA-Z]/';
    $v397 = [$v388, $v389, $v390, $v391, $v395, $v396];
    $v399 = 'a';
    foreach ($v397 as $v401) {
        $v1184 = 'named';
        $v403 = var_dump($v1184);
    }
}
class Anonymous1 {
    public function __toString() {
        $v189 = null;
        $v191 = serialize($v189);
        return $v191;
    }
}
$v1173 = null;
$v109 = var_dump($v1173);
$v25 = 'parent::who';
$v26 = [$v109, $v25];
$v27 = call_user_func($v26);
$v28 = C::test();
