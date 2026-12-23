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
$v1 = 12;
$v2 = 5;
$v3 = ($v1 + $v2);
echo $v3, "\n";
$v5 = ($v1 - $v2);
echo $v5, "\n";
$v7 = ($v1 * $v2);
echo $v7, "\n";
$v9 = ($v1 / $v2);
echo $v9, "\n";
$v11 = ($v1 % $v2);
echo $v11, "\n";
$v13 = ($v1 ** $v2);
echo $v13, "\n";
$v15 = ($v1 . $v2);
echo $v15, "\n";
$v17 = ($v1 == $v2);
echo $v17, "\n";
$v19 = ($v1 != $v2);
echo $v19, "\n";
$v21 = ($v1 === $v2);
echo $v21, "\n";
$v23 = ($v1 !== $v2);
echo $v23, "\n";
$v25 = ($v1 < $v2);
echo $v25, "\n";
$v27 = ($v1 <= $v2);
echo $v27, "\n";
$v29 = ($v1 > $v2);
echo $v29, "\n";
$v31 = ($v1 >= $v2);
echo $v31, "\n";
$v33 = ($v1 <=> $v2);
echo $v33, "\n";
$v35 = ($v1 && $v2);
echo $v35, "\n";
$v37 = ($v1 || $v2);
echo $v37, "\n";
$v39 = ($v1 xor $v2);
echo $v39, "\n";
$v41 = ($v1 & $v2);
echo $v41, "\n";
$v43 = ($v1 | $v2);
echo $v43, "\n";
$v45 = ($v1 ^ $v2);
echo $v45, "\n";
$v47 = ($v1 << $v2);
echo $v47, "\n";
$v49 = ($v1 >> $v2);
echo $v49, "\n";
$v51 = __ushr($v1, $v2);
echo $v51, "\n";
$v53 = ($v1 ?? $v2);
echo $v53, "\n";
$v55 = (!$v1);
echo $v55, "\n";
$v57 = (~$v1);
echo $v57, "\n";
$v59 = (-$v1);
echo $v59, "\n";
$v61 = (+$v1);
echo $v61, "\n";
$v63 = (++$v1);
echo $v63, "\n";
$v65 = (--$v1);
echo $v65, "\n";
$v67 = ($v1++);
echo $v67, "\n";
$v69 = ($v1--);
echo $v69, "\n";
$v71 = 'yes';
$v72 = 'no';
$v73 = ($v1 ? $v71 : $v72);
echo $v73, "\n";
$v75 = ((int) $v1);
echo $v75, "\n";
$v77 = ((float) $v1);
echo $v77, "\n";
$v79 = ((string) $v1);
echo $v79, "\n";
$v81 = ((bool) $v1);
echo $v81, "\n";
$v83 = ((array) $v1);
echo $v83, "\n";
$v85 = ((object) $v1);
echo $v85, "\n";
