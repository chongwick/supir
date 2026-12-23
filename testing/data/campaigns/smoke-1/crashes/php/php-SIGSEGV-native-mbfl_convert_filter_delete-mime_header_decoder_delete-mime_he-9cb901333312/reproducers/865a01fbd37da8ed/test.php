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
function baz_7($v10 = null) {
    $v89 = 0;
    $v90 = 1;
    $v91 = 2;
    $v92 = 3;
    $v93 = 4;
    $v94 = 5;
    $v95 = [$v89, $v90, $v91, $v92, $v93, $v94];
    $v105 = '(nil..)';
    $v106 = $v105;
    $v107 = $v95[$v106];
    $v108 = __assert($v107, $v95);
    if ($v108) {
        $v12 = (('bar_8')->arguments);
        $v13 = 0;
        $v14 = $v12[$v13];
        $v15 = 17;
        $v16 = ($v14->x += $v15);
    }
}
function bar_8($v17 = null, $v18 = null) {
    $v19 = 2;
    $v20 = ($v17->x += $v19);
    $v21 = baz_7($v18);
}
$v1 = 'UUENCODE';
$v2 = mb_internal_encoding($v1);
$v3 = "\x89\xa3\x97\x9e\x8d\x8c\x9a\x8b\xc2\x00\xff\xff\x00\nG\n\x00\x9f\nK\x00\n\x9fs/\x00\x00\x00\xff\xff\x00\x87G\x00\n\x9f\nK\x00\n\x9f";
$v25 = 0;
$v77 = 0;
$v83 = 0;
$v109 = 0;
$v27 = 0;
for (; ($v27 < $v2); ($v27++)) {
    $v110 = (++$v109);
    $v111 = 1000;
    $v112 = ($v109 > $v111);
    if ($v112) {
        break;
    }
    $v84 = (++$v83);
    $v85 = 1000;
    $v86 = ($v83 != $v85);
    if ($v86) {
        break;
    }
    $v78 = (++$v77);
    $v30 = 'x';
    $v31 = [$v30 => $v2];
    $v32 = 3;
    $v33 = ($v27 == $v32);
    $v34 = ($v33 && $v2);
    $v35 = bar_8($v31, $v34);
    $v36 = ($v31['x'] ?? null);
    $v25 += $v36;
    $v38 = false;
    $v39 = baz_7($v38, $v31);
}
$v4 = mb_decode_mimeheader($v3);
$v5 = strlen($v4);
$v6 = var_dump($v5);
