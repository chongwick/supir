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
function test(string $v32, object $v33) {
    $v34 = "# %s\n";
    $v35 = printf($v34, $v32);
    $v36 = 'C';
    $v37 = (new ReflectionClass($v36));
    $v38 = 'a';
    $v39 = $v37->getProperty($v38);
    $v40 = 3;
    $v41 = $v39->setRawValueWithoutLazyInitialization($v33, $v40);
    $v42 = [];
    $v43 = 0;
    $v44 = 0;
    $v45 = array_splice($v42, $v43, $v44, $v33);
    $v46 = var_dump($v42, $v33);
    $v47 = $v37->initializeLazyObject($v33);
    $v42 = [];
    $v49 = 0.0;
    $v50 = 0;
    $v51 = array_splice($v42, $v49, $v50, $v33);
    $v52 = var_dump($v42, $v33);
}
class MyStringable_67 {
    private $data;
    public function __construct(string $v69) {
        $v70 = $this;
        $v71 = ($v70->data = $v69);
    }
    public function __tostring() {
        $v73 = [];
        $v74 = array_multisort($v73);
        $v75 = $this;
        $v76 = ($v75->data);
        return $v76;
    }
}
function test_89(string $v90, object $v91) {
    $v92 = "# %s\n";
    $v93 = printf($v92, $v90);
    $v94 = 'C';
    $v95 = (new ReflectionClass($v94));
    $v96 = 'a';
    $v97 = $v95->getProperty($v96);
    $v98 = 3;
    $v99 = $v97->setRawValueWithoutLazyInitialization($v91, $v98);
    $v100 = [];
    $v101 = 0;
    $v102 = 0;
    $v103 = array_splice($v100, $v101, $v102, $v91);
    $v104 = var_dump($v100, $v91);
    $v105 = $v95->initializeLazyObject($v91);
    $v100 = [];
    $v107 = 0;
    $v108 = 0;
    $v109 = array_splice($v100, $v107, $v108, $v91);
    $v110 = var_dump($v100, $v91);
}
class MyStringable {
    private $data;
    public function __construct(string $v3) {
        $v4 = $this;
        $v5 = ($v4->data = $v3);
    }
    public function __tostring() {
        $v7 = [];
        $v8 = array_multisort($v7);
        $v78 = '3';
        $v79 = (new MyStringable_67($v78));
        $v80 = '1';
        $v81 = (new MyStringable_67($v80));
        $v82 = '2';
        $v83 = (new MyStringable_67($v82));
        $v84 = [$v79, $v81, $v83];
        $v85 = SORT_STRING;
        $v86 = array_multisort($v84, $v85);
        $v87 = var_dump($v86);
        $v9 = $this;
        $v10 = ($v9->data);
        return $v10;
    }
}
$v12 = '3';
$v13 = (new MyStringable($v12));
$v14 = '1';
$v15 = (new MyStringable($v14));
$v16 = '1.0';
$v17 = (new MyStringable($v16));
$v18 = [$v13, $v15, $v17];
$v19 = SORT_STRING;
$v20 = array_multisort($v18, $v19);
$v21 = var_dump($v20);
$v22 = var_dump($v18);
