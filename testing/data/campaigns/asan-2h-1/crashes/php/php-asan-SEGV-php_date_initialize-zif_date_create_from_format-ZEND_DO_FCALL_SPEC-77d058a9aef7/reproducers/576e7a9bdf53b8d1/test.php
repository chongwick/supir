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
#[\AllowDynamicProperties]
class C_99 {
    public $_private_field = 'test';
    public function setField($v116 = null) {
        $v117 = $this;
        $v118 = ($v117->_private_field = $v116);
    }
    public function getField() {
        $v120 = $this;
        $v121 = ($v120->_private_field);
        return $v121;
    }
}
abstract class MyDatePeriod extends DatePeriod {
    public function foo() {
        $v100 = 'sameValue';
        $v101 = function ($v102 = null, $v103 = null) {
            $v104 = ($v102 !== $v103);
            if ($v104) {
                $v106 = 'Expected: ';
                $v107 = ($v106 . $v103);
                $v108 = ' but got: ';
                $v109 = ($v107 . $v108);
                $v110 = ($v109 . $v102);
                $v111 = (new Exception($v110));
                throw __throwable($v111);
            }
        };
        $v113 = [$v100 => $v101];
        $v132 = 0;
        for (; ($v132 < 1000); ($v132++)) {
            $v136 = (new C_99());
            $v139 = __assert($v113);
            $v140 = 'foo';
            $v141 = ($v140 . $v132);
            $v142 = $v136->setField($v141);
            $v146 = __assert($v113);
        }
    }
}
abstract class MyDateTime extends DateTime {
    abstract public function foo();
}
abstract class MyDateTimeImmutable extends DateTimeImmutable {
    abstract public function foo();
}
try {
    $v8 = 'R5';
    $v9 = MyDatePeriod::createFromISO8601String($v8);
}
catch (Error $v11) {
    $v12 = get_class($v11);
    $v13 = ': ';
    $v14 = $v11->getMessage();
    $v15 = "\n";
    echo $v12, $v13, $v14, $v15;
}
try {
    $v18 = 'Y-m-d';
    $v19 = '2025-01-01';
    $v20 = MyDateTime::createFromFormat($v18, $v19);
}
catch (Error $v11) {
    $v23 = get_class($v11);
    $v24 = ': ';
    $v25 = $v11->getMessage();
    $v26 = "\n";
    echo $v23, $v24, $v25, $v26;
}
try {
    $v29 = (new DateTimeImmutable());
    $v30 = MyDateTime::createFromImmutable($v29);
}
catch (Error $v11) {
    $v33 = get_class($v11);
    $v34 = ': ';
    $v35 = $v11->getMessage();
    $v36 = "\n";
    echo $v33, $v34, $v35, $v36;
}
try {
    $v39 = (new DateTimeImmutable());
    $v40 = MyDateTime::createFromInterface($v39);
}
catch (Error $v11) {
    $v43 = get_class($v11);
    $v44 = ': ';
    $v45 = $v11->getMessage();
    $v46 = "\n";
    echo $v43, $v44, $v45, $v46;
}
try {
    $v49 = 0;
    $v50 = MyDateTime::createFromTimestamp($v49);
}
catch (Error $v11) {
    $v53 = get_class($v11);
    $v54 = ': ';
    $v55 = $v11->getMessage();
    $v56 = "\n";
    echo $v53, $v54, $v55, $v56;
}
try {
    $v59 = 'Y-m-d';
    $v60 = '2025-01-01';
    $v61 = MyDateTimeImmutable::createFromFormat($v59, $v60);
}
catch (Error $v11) {
    $v64 = get_class($v11);
    $v65 = ': ';
    $v66 = $v11->getMessage();
    $v67 = "\n";
    echo $v64, $v65, $v66, $v67;
}
try {
    $v70 = (new DateTime());
    $v71 = MyDateTimeImmutable::createFromMutable($v70);
}
catch (Error $v11) {
    $v74 = get_class($v11);
    $v75 = ': ';
    $v76 = $v11->getMessage();
    $v77 = "\n";
    echo $v74, $v75, $v76, $v77;
}
try {
    $v80 = (new DateTime());
    $v81 = MyDateTimeImmutable::createFromInterface($v80);
}
catch (Error $v11) {
    $v84 = get_class($v11);
    $v85 = ': ';
    $v86 = $v11->getMessage();
    $v87 = "\n";
    echo $v84, $v85, $v86, $v87;
}
try {
    $v90 = 0;
    $v91 = MyDateTimeImmutable::createFromTimestamp($v90);
}
catch (Error $v11) {
    $v94 = get_class($v11);
    $v95 = ': ';
    $v96 = $v11->getMessage();
    $v97 = "\n";
    echo $v94, $v95, $v96, $v97;
}
