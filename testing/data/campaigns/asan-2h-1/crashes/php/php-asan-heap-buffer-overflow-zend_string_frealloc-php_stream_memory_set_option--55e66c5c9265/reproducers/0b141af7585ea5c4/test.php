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
class ObjectOne {
    public $a = [0 => '1st', 1 => 1, 2 => '3rd', '4th' => 4];
    public function offsetExists($v21) {
        $v22 = __METHOD__;
        $v23 = ('(' . $v21 . ")\n");
        $v24 = ($v22 . $v23);
        echo $v24;
        $v26 = $this;
        $v27 = ($v26->a);
        $v28 = array_key_exists($v21, $v27);
        return $v28;
    }
    public function offsetGet($v31) {
        $v32 = __METHOD__;
        $v33 = ('(' . $v31 . ")\n");
        $v34 = ($v32 . $v33);
        echo $v34;
        $v36 = $this;
        $v37 = ($v36->a);
        $v38 = $v31[$v37];
        return $v38;
    }
    public function offsetSet($v41, $v42) {
        $v44 = ('(' . $v41 . ',' . $v42 . ")\n");
        $v43 = __METHOD__;
        $v45 = ($v44 . $v43);
        echo $v45;
        $v47 = $this;
        $v48 = ($v47->a);
        $v49 = ($v48[$v41] = $v42);
        $v50 = ($v47->a = $v48);
    }
    public function offsetUnset($v52) {
        $v53 = __METHOD__;
        $v54 = ('(' . $v52 . ")\n");
        $v55 = ($v53 . $v54);
        echo $v55;
        $v57 = $this;
        $v58 = ($v57->a);
        unset($v58[$v52]);
        $v60 = ($v57->a = $v58);
    }
}
$v61 = (new SplTempFileObject());
try {
    $v63 = (-1);
    $v64 = $v61->ftruncate($v63);
}
catch (ValueError $v66) {
    $v68 = ': ';
    $v67 = get_class($v66);
    $v69 = $v66->getMessage();
    $v70 = PHP_EOL;
    echo $v68, $v67, $v69, $v70;
}
if (empty($GLOBALS['__declared2'])) {
    $GLOBALS['__declared2'] = true;
    eval("interface foo {\n    public function bar() : foo;\n};");
}
class qux {
    public function bar() {
        $v6 = (new qux());
        $v7 = $v6->bar();
        return $v7;
    }
}
$v6 = (new qux());
$v7 = $v6->bar();
$v8 = get_class($v7);
echo $v8;
