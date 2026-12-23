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
class Box {
    public $value;
}
class Test_3 {
    public function __destruct() {
        $v5 = $GLOBALS;
        $v6 = 'box';
        $v7 = $v5[$v6];
        $v8 = &$v7;
        $v16 = (new Test_3());
        $v9 = null;
        $v10 = ($v16->value = $v9);
    }
}
function test($v11) {
    $v12 = (new Test_3());
    $v38 = function () {
        $v29 = function ($v30 = null) {
            if (false) {
                yield;
            }
            $v31 = null;
            $v32 = ($v30 == $v31);
            if ($v32) {
                $v20 = __const('stdClass');
                $v21 = [];
                $v22 = 'poisoned';
                $v23 = 'get';
                $v24 = function () {
                    $v25 = (new Test262Error());
                    throw __throwable($v25);
                };
                $v27 = [$v23 => $v24];
                $v28 = $v20->defineProperty($v21, $v22, $v27);
                $v30 = $v28;
            }
            $v35 = null;
            ['poisoned' => $v35] = __fields($v30);
        };
        $v39 = $v29();
    };
    $box = $v11;
$tmp = $v38;
$v13 = ($box->value = &$tmp);
$v11 = $box ?? null;
$v38 = $tmp ?? null;
    $v14 = var_dump($v13);
}
$v15 = (new Box());
$v16 = (new Test_3());
$v17 = ($v15->value = $v16);
$v18 = test($v15);
$v19 = test($v15);
