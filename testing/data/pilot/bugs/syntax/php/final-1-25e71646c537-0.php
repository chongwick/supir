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
function __prop_store($object, $name, $value) {
    if (\is_object($object)) {
        $object->{$name} = $value;
    }
    return $value;
}
$v3 = 'R2/2012-07-01T00:00:00Z/P7D';
$v4 = (new DatePeriod($v3));
foreach ($v4 as $v6 => $v7) {
    $v8 = ('' . $v6 . ': ');
    $v9 = 'Y-m-d';
    $v10 = $v7->format($v9);
    $v11 = "\n";
    echo $v8, $v10, $v11;
}
$v13 = "\n";
echo $v13;
$v15 = $v4->getIterator();
foreach ($v15 as $v6 => $v7) {
    $v19 = ('' . $v6 . ': ');
    $v20 = 'Y-m-d';
    $v21 = $v7->format($v20);
    $v22 = "\n";
    echo $v19, $v21, $v22;
}
$v24 = "\n";
echo $v24;
$v26 = $v4->getIterator();
for (; $v26->valid(); $v26->next()) {
    $v6 = $v26->key();
    $v7 = $v26->current();
    $v31 = ('' . $v6 . ': ');
    $v32 = 'Y-m-d';
    $v33 = $v7->format($v32);
    $v34 = "\n";
    echo $v31, $v33, $v34;
}
$v37 = "\n";
echo $v37;
$v39 = $v26->rewind();
for (; $v26->valid(); $v26->next()) {
    $v6 = $v26->key();
    $v7 = $v26->current();
}
$v50 = "\n";
echo $v50;
$v52 = (new IteratorIterator($v4));
foreach ($v52 as $v6 => $v7) {
    $v56 = ('' . $v6 . ': ');
    $v57 = 'Y-m-d';
    $v58 = $v7->format($v57);
    $v59 = "\n";
    echo $v56, $v58, $v59;
}
class MyDatePeriod1 extends DatePeriod {
}
$v61 = "\n";
echo $v61;
$v63 = 'R2/2012-07-01T00:00:00Z/P7D';
$v4 = (new MyDatePeriod1($v63));
foreach ($v4 as $v6 => $v7) {
    $v68 = ('' . $v6 . ': ');
    $v69 = 'Y-m-d';
    $v70 = $v7->format($v69);
    $v71 = "\n";
    echo $v68, $v70, $v71;
}
class MyDatePeriod2 extends DatePeriod {
    public function getIterator() {
        $v74 = 1;
        $v75 = 2;
        $v76 = 3;
        $v77 = [$v74, $v75, $v76];
        $v78 = (new ArrayIterator($v77));
        return $v78;
    }
}
$v80 = "\n";
echo $v80;
$v82 = 'R2/2012-07-01T00:00:00Z/P7D';
$v4 = (new MyDatePeriod2($v82));
foreach ($v4 as $v6 => $v86) {
    $v87 = ('' . $v6 . ': ' . $v86 . "\n");
    echo $v87;
}
