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
$v1 = 'Europe/Amsterdam';
$v2 = date_default_timezone_set($v1);
$v3 = 'Y-m-d';
$v4 = 12;
$v5 = 0;
$v6 = 0;
$v7 = 3;
$v8 = 0;
$v9 = 2000;
$v10 = mktime($v4, $v5, $v6, $v7, $v8, $v9);
$v11 = date($v3, $v10);
$v12 = "\n";
$v13 = ($v11 . $v12);
echo $v13;
$v15 = 'Y-m-d';
$v16 = 12;
$v17 = 0;
$v18 = 0;
$v19 = 3;
$v20 = (-1);
$v21 = 2000;
$v22 = mktime($v16, $v17, $v18, $v19, $v20, $v21);
$v23 = date($v15, $v22);
$v24 = "\n";
$v25 = ($v23 . $v24);
echo $v25;
$v27 = 'Y-m-d';
$v28 = 9007199254740991;
$v29 = 0;
$v30 = 0;
$v31 = 2;
$v32 = 29;
$v33 = 2000;
$v34 = mktime($v28, $v29, $v30, $v31, $v32, $v33);
$v35 = date($v27, $v34);
$v36 = "\n";
$v37 = ($v35 . $v36);
echo $v37;
$v39 = 'Y-m-d';
$v40 = 12;
$v41 = 0;
$v42 = 0;
$v43 = 3;
$v44 = 0;
$v45 = 2001;
$v46 = mktime($v40, $v41, $v42, $v43, $v44, $v45);
$v47 = date($v39, $v46);
$v48 = "\n";
$v49 = ($v47 . $v48);
echo $v49;
$v51 = 'Y-m-d';
$v52 = 12;
$v53 = 0;
$v54 = 0;
$v55 = 2;
$v56 = 29;
$v57 = 2001;
$v58 = mktime($v52, $v53, $v54, $v55, $v56, $v57);
$v59 = date($v51, $v58);
$v60 = "\n";
$v61 = ($v59 . $v60);
echo $v61;
$v63 = 'Y-m-d';
$v64 = 12;
$v65 = 0;
$v66 = 0;
$v67 = 0;
$v68 = 0;
$v69 = 2000;
$v70 = mktime($v64, $v65, $v66, $v67, $v68, $v69);
$v71 = date($v63, $v70);
$v72 = "\n";
$v73 = ($v71 . $v72);
echo $v73;
