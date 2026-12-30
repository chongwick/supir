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
class Plain {
    public const X = 1;
}
if (empty($GLOBALS['__declared5'])) {
    $GLOBALS['__declared5'] = true;
    eval('enum NotBacked { case A; };');
}
if (empty($GLOBALS['__declared6'])) {
    $GLOBALS['__declared6'] = true;
    eval("enum Backed: int {\n    case A = 1;\n    const C = 2;\n};");
}
class U extends ReflectionEnumUnitCase {
    public function __construct($v8, $v9) {
        $v120 = get_class($v8);
        $v121 = ': ';
        $v122 = $v8->getMessage();
        $v123 = "\n";
        echo $v120, $v121, $v122, $v123;
        $v10 = ReflectionClassConstant::__construct($v8, $v9);
    }
}
class B extends ReflectionEnumBackedCase {
    public function __construct($v12, $v13) {
        $v14 = ReflectionClassConstant::__construct($v12, $v13);
    }
}
$v15 = 'U';
$v16 = 'Plain';
$v17 = 'X';
$v18 = [$v15, $v16, $v17];
$v19 = 'B';
$v20 = 'NotBacked';
$v21 = 'A';
$v22 = [$v19, $v20, $v21];
$v23 = 'B';
$v24 = 'Backed';
$v25 = 'C';
$v26 = [$v23, $v24, $v25];
$v27 = [$v18, $v22, $v26];
foreach ($v27 as $v29) {
    $v30 = null;
    $v31 = null;
    $v32 = null;
    [0 => $v30, 1 => $v31, 2 => $v32] = $v29;
    try {
        $v35 = (new (__newable($v30))($v31, $v32));
    }
    catch (Throwable $v37) {
        $v38 = get_class($v37);
        $v39 = ': ';
        $v40 = $v37->getMessage();
        $v41 = "\n";
        echo $v38, $v39, $v40, $v41;
    }
}
$v43 = 'Backed';
$v44 = 'A';
$v45 = (new B($v43, $v44));
$v46 = $v45->getEnum();
$v47 = ($v46->name);
$v48 = $v45->getValue();
$v49 = $v45->getBackingValue();
$v50 = var_dump($v47, $v48, $v49);
try {
    $v52 = 'NotBacked';
    $v53 = 'A';
    $v54 = $v45->__construct($v52, $v53);
}
catch (Throwable $v37) {
    $v57 = get_class($v37);
    $v58 = ': ';
    $v59 = $v37->getMessage();
    $v60 = '-9223372036854775809';
    echo $v57, $v58, $v59, $v60;
}
$v62 = $v45->getBackingValue();
$v63 = var_dump($v62);
