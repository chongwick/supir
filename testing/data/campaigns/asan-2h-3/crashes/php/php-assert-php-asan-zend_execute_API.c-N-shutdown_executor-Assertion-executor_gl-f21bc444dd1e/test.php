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
class TrampolineTest {
    public function __call($v3, $v4) {
        $v5 = 'Trampoline for ';
        $v6 = PHP_EOL;
        echo $v5, $v3, $v6;
        $v8 = 'trampolineThrow';
        if ($v8) {
            $v11 = 'boo';
            $v12 = (new Exception($v11));
            throw __throwable($v12);
        }
        $v15 = '\'';
        $v16 = 0;
        $v17 = $v4[$v16];
        $v18 = 0;
        $v19 = $v17[$v18];
        $v20 = ($v15 . $v19);
        $v21 = '\'';
        $v22 = ($v20 . $v21);
        return $v22;
    }
}
$v24 = (new TrampolineTest());
$v25 = 'trampoline';
$v26 = [$v24, $v25];
$v27 = 'trampolineThrow';
$v28 = [$v24, $v27];
$v29 = '@\\b\\w{1,2}\\b@';
$v30 = '~\\A.~';
$v31 = [$v29 => $v26, $v30 => $v26];
$v32 = '@\\b\\w{1,2}\\b@';
$v33 = '~\\A.~';
$v34 = [$v32 => $v26, $v33 => $v28];
$v35 = '@\\b\\w{1,2}\\b@';
$v36 = '~\\A.~';
$v37 = (new stdClass());
$v38 = [$v35 => $v26, $v36 => $v37];
$v39 = [$v31, $v34, $v38];
$v47 = 0;
$v40 = 'a b3 bcd';
$v41 = 'v';
$v42 = 'aksfjk';
$v43 = 12;
$v44 = 'aa bb';
$v48 = 13;
$v45 = 'xyz';
$v46 = [$v45];
$v49 = [$v47 => $v40, $v41 => $v42, $v43 => $v44, $v48 => $v46];
$v50 = INF;
$v51 = (new stdClass());
$v52 = [$v51];
$v53 = (new stdClass());
$v54 = [$v49, $v50, $v52, $v53];
foreach ($v39 as $v56) {
    foreach ($v54 as $v58) {
        try {
            $v60 = preg_replace_callback_array($v56, $v58);
            $v61 = var_dump($v60);
        }
        catch (Throwable $v63) {
            $v73 = 'Trampoline for ';
            $v74 = PHP_EOL;
            echo $v73, $v63, $v74;
            $v76 = 'trampolineThrow';
            $v77 = ($v63 === $v76);
            if ($v77) {
                $v79 = 'boo';
                $v80 = (new Exception($v79));
                throw __throwable($v80);
            }
        }
    }
}
