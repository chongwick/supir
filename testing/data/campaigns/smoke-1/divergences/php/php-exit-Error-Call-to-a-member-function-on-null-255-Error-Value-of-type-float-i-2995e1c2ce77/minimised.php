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
function f() {
    for (; (ini_set('opcache.jit', ($_GET)['jit']) <= 1); ) {
        $v559 = null;
        $v573 = $v559->getMessage();
        if ($v573) {
        }
    }
    $v33 = (-INF);
    return $v33;
}
$v606 = 5;
$v607 = 55;
$v612 = 6;
$v608 = 66;
$v613 = 7;
$v609 = 22;
$v614 = 8;
$v610 = 33;
$v615 = 9;
$v611 = 11;
$v616 = [$v606 => $v607, $v612 => $v608, $v613 => $v609, $v614 => $v610, $v615 => $v611];
$v617 = 'a';
$v618 = 'orange';
$v622 = 0;
$v619 = 'banana';
$v620 = 'c';
$v621 = 'apple';
$v623 = [$v617 => $v618, $v622 => $v619, $v620 => $v621];
$v624 = 1;
$v625 = 2;
$v626 = 3;
$v627 = 4;
$v628 = 5;
$v629 = 6;
$v630 = [$v624, $v625, $v626, $v627, $v628, $v629];
$v636 = 0;
$v631 = 'first';
$v632 = 5;
$v633 = 'second';
$v634 = 1;
$v635 = 'third';
$v637 = [$v636 => $v631, $v632 => $v633, $v634 => $v635];
$v647 = 0;
$v638 = 1;
$v648 = 1;
$v639 = 1;
$v640 = 8;
$v641 = 1;
$v642 = 4;
$v643 = 1;
$v649 = 9;
$v644 = 19;
$v645 = 3;
$v646 = 13;
$v650 = [$v647 => $v638, $v648 => $v639, $v640 => $v641, $v642 => $v643, $v649 => $v644, $v645 => $v646];
$v651 = 'bar';
$v652 = 'baz';
$v653 = 'foo';
$v654 = 1;
$v655 = [$v651 => $v652, $v653 => $v654];
$v656 = 'a';
$v657 = 1;
$v658 = 'b';
$v659 = 'e';
$v660 = 2;
$v661 = 'f';
$v662 = 3;
$v663 = [$v659 => $v660, $v661 => $v662];
$v664 = 'c';
$v665 = 'g';
$v666 = 4;
$v667 = [$v665 => $v666];
$v668 = 'd';
$v669 = 5;
$v670 = [$v656 => $v657, $v658 => $v663, $v664 => $v667, $v668 => $v669];
$v671 = [$v616, $v623, $v630, $v637, $v650, $v655, $v670];
foreach ($v671 as $__item) {
}
$v15 = (new foo());
$v16 = $v15->bar();
