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
$v1 = "== Empty needle should raise an error ==\n";
echo $v1;
try {
    $v4 = '';
    $v5 = '';
    $v6 = mb_substr_count($v4, $v5);
    $v7 = var_dump($v6);
}
catch (ValueError $v9) {
    $v10 = get_class($v9);
    $v11 = ': ';
    $v12 = $v9->getMessage();
    $v13 = PHP_EOL;
    echo $v10, $v11, $v12, $v13;
}
try {
    $v16 = "\xef\xbf\xbd\xef\xbf\xbd";
    $v17 = '';
    $v18 = mb_substr_count($v16, $v17);
    $v19 = var_dump($v18);
}
catch (ValueError $v9) {
    $v22 = get_class($v9);
    $v23 = ': ';
    $v24 = $v9->getMessage();
    $v25 = PHP_EOL;
    echo $v22, $v23, $v24, $v25;
}
try {
    $v28 = 'abcdef';
    $v29 = "\x1b(B";
    $v30 = 'ISO-2022-JP';
    $v31 = mb_substr_count($v28, $v29, $v30);
    $v32 = var_dump($v31);
}
catch (ValueError $v9) {
    $v35 = get_class($v9);
    $v36 = ': ';
    $v37 = $v9->getMessage();
    $v38 = PHP_EOL;
    echo $v35, $v36, $v37, $v38;
}
$v40 = "== Return value for empty haystack should always be zero ==\n";
echo $v40;
$v42 = '';
$v43 = "\xa4\xa2";
$v44 = mb_substr_count($v42, $v43);
$v45 = var_dump($v44);
$v46 = '';
$v47 = 0;
$v48 = chr($v47);
$v49 = mb_substr_count($v46, $v48);
$v50 = var_dump($v49);
$v51 = "== Try searching using various encodings ==\n";
echo $v51;
$v53 = 'abcacba';
$v54 = 100;
$v55 = str_repeat($v53, $v54);
$v56 = 'bca';
$v57 = mb_substr_count($v55, $v56);
$v58 = var_dump($v57);
$v59 = "\xa4\xa2\xa4\xa4\xa4\xa6\xa4\xa2\xa4\xa6\xa4\xa4\xa4\xa2";
$v60 = 100;
$v55 = str_repeat($v59, $v60);
$v62 = "\xa4\xa4\xa4\xa6\xa4\xa2";
$v63 = mb_substr_count($v55, $v62);
$v64 = var_dump($v63);
$v65 = 'UTF-8';
$v66 = mb_convert_encoding($v55, $v65);
$v67 = mb_convert_encoding($v62, $v65);
$v68 = mb_substr_count($v66, $v67, $v65);
$v69 = var_dump($v68);
$v65 = 'Shift_JIS';
$v71 = mb_convert_encoding($v55, $v65);
$v72 = mb_convert_encoding($v62, $v65);
$v73 = mb_substr_count($v71, $v72, $v65);
$v74 = var_dump($v73);
$v75 = 'abcacbabca';
$v76 = 100;
$v55 = str_repeat($v75, $v76);
$v78 = 'bca';
$v79 = mb_substr_count($v55, $v78);
$v80 = var_dump($v79);
$v81 = "== Regression tests ==\n";
echo $v81;
$v83 = "\xef\xff";
$v84 = "\xf8";
$v85 = 'UTF-8';
$v86 = mb_substr_count($v83, $v84, $v85);
$v87 = "\n";
echo $v86, $v87;
$v89 = '+';
$v90 = '+';
$v91 = 'UTF7-IMAP';
$v92 = mb_substr_count($v89, $v90, $v91);
$v93 = "\n";
echo $v92, $v93;
