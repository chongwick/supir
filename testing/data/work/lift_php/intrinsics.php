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
$v1 = [];
$v2 = (new stdClass());
$v3 = ($v2->self = $v2);
$v8 = __assert($v1);
$v9 = __assert($v1, $v1);
$v10 = __instanceof($v1, $v1);
$v11 = __assert($v1, $v2);
$v12 = __instanceof($v1, $v2);
$v4 = NAN;
$v13 = __assert($v1, $v4);
$v14 = __instanceof($v1, $v4);
$v5 = 'x';
$v15 = __assert($v1, $v5);
$v16 = __instanceof($v1, $v5);
$v6 = null;
$v17 = __assert($v1, $v6);
$v18 = __instanceof($v1, $v6);
$v7 = [];
$v19 = __assert($v1, $v7);
$v20 = __instanceof($v1, $v7);
$v21 = __clone($v1);
$v22 = __assert($v2);
$v23 = __assert($v2, $v1);
$v24 = __instanceof($v2, $v1);
$v25 = __assert($v2, $v2);
$v26 = __instanceof($v2, $v2);
$v27 = __assert($v2, $v4);
$v28 = __instanceof($v2, $v4);
$v29 = __assert($v2, $v5);
$v30 = __instanceof($v2, $v5);
$v31 = __assert($v2, $v6);
$v32 = __instanceof($v2, $v6);
$v33 = __assert($v2, $v7);
$v34 = __instanceof($v2, $v7);
$v35 = __clone($v2);
$v36 = __assert($v4);
$v37 = __assert($v4, $v1);
$v38 = __instanceof($v4, $v1);
$v39 = __assert($v4, $v2);
$v40 = __instanceof($v4, $v2);
$v41 = __assert($v4, $v4);
$v42 = __instanceof($v4, $v4);
$v43 = __assert($v4, $v5);
$v44 = __instanceof($v4, $v5);
$v45 = __assert($v4, $v6);
$v46 = __instanceof($v4, $v6);
$v47 = __assert($v4, $v7);
$v48 = __instanceof($v4, $v7);
$v49 = __clone($v4);
$v50 = __assert($v5);
$v51 = __assert($v5, $v1);
$v52 = __instanceof($v5, $v1);
$v53 = __assert($v5, $v2);
$v54 = __instanceof($v5, $v2);
$v55 = __assert($v5, $v4);
$v56 = __instanceof($v5, $v4);
$v57 = __assert($v5, $v5);
$v58 = __instanceof($v5, $v5);
$v59 = __assert($v5, $v6);
$v60 = __instanceof($v5, $v6);
$v61 = __assert($v5, $v7);
$v62 = __instanceof($v5, $v7);
$v63 = __clone($v5);
$v64 = __assert($v6);
$v65 = __assert($v6, $v1);
$v66 = __instanceof($v6, $v1);
$v67 = __assert($v6, $v2);
$v68 = __instanceof($v6, $v2);
$v69 = __assert($v6, $v4);
$v70 = __instanceof($v6, $v4);
$v71 = __assert($v6, $v5);
$v72 = __instanceof($v6, $v5);
$v73 = __assert($v6, $v6);
$v74 = __instanceof($v6, $v6);
$v75 = __assert($v6, $v7);
$v76 = __instanceof($v6, $v7);
$v77 = __clone($v6);
$v78 = __assert($v7);
$v79 = __assert($v7, $v1);
$v80 = __instanceof($v7, $v1);
$v81 = __assert($v7, $v2);
$v82 = __instanceof($v7, $v2);
$v83 = __assert($v7, $v4);
$v84 = __instanceof($v7, $v4);
$v85 = __assert($v7, $v5);
$v86 = __instanceof($v7, $v5);
$v87 = __assert($v7, $v6);
$v88 = __instanceof($v7, $v6);
$v89 = __assert($v7, $v7);
$v90 = __instanceof($v7, $v7);
$v91 = __clone($v7);
$v92 = 'survived';
echo $v92, "\n";
