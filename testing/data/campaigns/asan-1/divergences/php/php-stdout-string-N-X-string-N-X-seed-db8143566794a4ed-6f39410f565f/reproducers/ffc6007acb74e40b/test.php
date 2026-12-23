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
abstract class fail {
    public function show() {
    }
}
class pass_83 extends fail {
    public function show() {
        $v86 = "Call to function show()\n";
        echo $v86;
    }
    public function error() {
        $v89 = parent::show();
    }
}
class pass_121 extends fail {
    public function show() {
        $v124 = "Call to function show()\n";
        echo $v124;
    }
    public function error() {
        $v127 = parent::show();
    }
}
class C {
    public function __wakeup() {
        $v139 = 'a';
        $v140 = 200;
        $v141 = 1024;
        $v142 = ($v140 * $v141);
        $v143 = 1024;
        $v144 = ($v142 * $v143);
        $v145 = str_repeat($v139, $v144);
    }
}
$v1 = '(\\d+)';
$v3 = '123';
$v2 = '\\k<num';
$v4 = mb_ereg_replace($v1, $v3, $v2);
$v5 = bin2hex($v4);
$v6 = var_dump($v5);
$v90 = 4;
$v8 = '\\k\'num';
$v9 = '../..';
$v10 = mb_ereg_replace($v90, $v8, $v9);
$v11 = bin2hex($v10);
$v12 = var_dump($v11);
$v13 = '(x)(y)';
$v14 = 'a\\k<n';
$v15 = 'xy';
$v16 = mb_ereg_replace($v13, $v14, $v15);
$v17 = bin2hex($v16);
$v18 = var_dump($v17);
class pass extends fail {
    public function show() {
        $v35 = "Call to function show()\n";
        echo $v35;
    }
    public function error() {
        $v38 = parent::show();
    }
}
$v19 = '(\\d+)';
$v20 = "a\\k\xf0";
$v21 = '123';
$v22 = mb_ereg_replace($v19, $v20, $v21);
$v23 = bin2hex($v22);
$v24 = var_dump($v23);
$v48 = "Call to function show()\n";
$v30 = var_dump($v48);
