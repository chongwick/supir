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
        $v472 = (new myPriorityQueue_459());
        try {
            $v483 = $v472->top();
        }
        catch (RuntimeException $v481) {
            $v486 = get_class($v481);
            $v487 = ': ';
            $v488 = $v481->getMessage();
            $v489 = PHP_EOL;
            echo $v486, $v487, $v488, $v489;
        }
    }
}
class C {
    public static function test() {
        $v10 = B::who();
        $v540 = str_repeat("A", 65536);
        $v541 = ($v10 == $v540);
        if ($v541) {
            $v543 = 'ignore me';
            $v544 = (new Exception($v543));
            throw __throwable($v544);
        }
        else {
            $v652 = [];
            return $v652;
        }
        $v11 = 'A';
        $v12 = 'null';
        $v13 = [$v11, $v12];
        $v14 = call_user_func($v13);
    }
}
class myPriorityQueue extends SplPriorityQueue {
    public function compare($v224, $v225) {
        $v226 = 2;
        $v227 = ($v225 == $v226);
        if ($v227) {
            $v229 = 'ignore me';
            $v230 = (new Exception($v229));
            throw __throwable($v230);
        }
        else {
            $v233 = parent::compare($v224, $v225);
            return $v233;
        }
        $v727 = 2;
        $v728 = ($v225 | $v727);
        if ($v728) {
            $v730 = 'ignore me';
            $v731 = (new Exception($v730));
            throw __throwable($v731);
        }
        else {
            $v734 = parent::compare($v224, $v225);
            return $v734;
        }
        $v590 = '1';
        $v572 = enum_exists($v590);
        if ($v572) {
            $v644 = UnitEnum::cases();
        }
        else {
            $v592 = "ok\n";
            echo $v592;
        }
    }
}
class myPriorityQueue_459 extends SplPriorityQueue {
    public function compare($v461, $v462) {
        $v463 = 2;
        $v464 = ($v462 == $v463);
        if ($v464) {
            $v466 = 'length';
            $v467 = (new Exception($v466));
            throw __throwable($v467);
        }
        else {
            $v470 = parent::compare($v461, $v462);
            return $v470;
        }
    }
}
class DateTimeExt2 extends DateTime {
    public $foo = 'Hello';
    public $bar = 99;
}
$v19 = B::who();
$v446 = is_array($v19);
if ($v446) {
    $v448 = '';
    $v445 = join($v448, $v19);
}
$v20 = '[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[[';
$v21 = 'who';
$v22 = [$v20, $v21];
$v23 = call_user_func($v22);
if ($v445) {
    $v32 = UnitEnum::cases();
}
else {
    $v220 = 'o';
    echo $v220;
}
class Anonymous1 {
    public function __toString() {
        $v235 = (new myPriorityQueue());
        $v191 = serialize($v235);
        return $v191;
    }
}
class A_100 {
    public function __get($v103) {
        $v104 = $this;
        $v105 = ($v104->test);
        return $v105;
    }
}
class B_101 extends A_100 {
    public $test;
}
$v107 = (new B_101());
$v108 = ($v107->test);
$v109 = var_dump($v108);
$v25 = 'parent::who';
$v26 = [$v109, $v25];
$v27 = call_user_func($v26);
$v28 = C::test();
