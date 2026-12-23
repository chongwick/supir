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
class father {
    public function f0() {
    }
    public function f1() {
    }
    public function f2() {
    }
    protected function f3() {
    }
    private function f4() {
    }
}
class Test {
    public $public;
    protected $protected;
    private $private;
    public function dump() {
        if (empty($GLOBALS['__declared26'])) {
    $GLOBALS['__declared26'] = true;
    eval("trait T {\n    abstract static public function method(int \$a, string \$b);\n};");
}
$v26 = null;
        $v4 = var_dump($v26);
        $v53 = 0;
        $v54 = 'a1_teasermenu';
        $v55 = 'downloadcounter';
        $v56 = 2777;
        $v57 = 'versions';
        $v58 = '0.1.0';
        $v59 = 'title';
        $v60 = 'A1 Teasermenu';
        $v61 = 'description';
        $v62 = 'Displays a teaser for advanced subpages or a selection of advanced pages';
        $v63 = 'state';
        $v64 = 'stable';
        $v65 = 'reviewstate';
        $v66 = 0;
        $v67 = 'category';
        $v68 = 'plugin';
        $v69 = 'downloadcounter';
        $v70 = 2787;
        $v71 = 'lastuploaddate';
        $v72 = 1088427240;
        $v73 = 'dependencies';
        $v74 = 'depends';
        $v75 = 'typo3';
        $v76 = '';
        $v77 = 'php';
        $v78 = '';
        $v79 = 'cms';
        $v80 = '';
        $v81 = [$v75 => $v76, $v77 => $v78, $v79 => $v80];
        $v82 = 'conflicts';
        $v83 = '';
        $v84 = '';
        $v85 = [$v83 => $v84];
        $v86 = [$v74 => $v81, $v82 => $v85];
        $v87 = 'authorname';
        $v88 = 'Mirko Balluff';
        $v89 = 'authoremail';
        $v90 = 'balluff@amt1.de';
        $v91 = 'ownerusername';
        $v92 = 'amt1';
        $v93 = 't3xfilemd5';
        $v94 = '3a4ec198b6ea8d0bc2d69d9b7400398f';
        $v95 = [$v59 => $v60, $v61 => $v62, $v63 => $v64, $v65 => $v66, $v67 => $v68, $v69 => $v70, $v71 => $v72, $v73 => $v86, $v87 => $v88, $v89 => $v90, $v91 => $v92, $v93 => $v94];
        $v96 = [$v58 => $v95];
        $v97 = [$v55 => $v56, $v57 => $v96];
        $v98 = [$v54 => $v97];
        $v99 = [];
        while (($v53 < 1200)) {
            $v103 = ($v99[] = $v98);
            $v104 = ($v53++);
        }
        $v6 = debug_zval_dump(father::class);
    }
}
$v7 = (new Test());
$v8 = $v7->dump();
function foo1($v40) {
    $v108 = (new stdClass());
    $a = $v108;
$v113 = ($a->b[] =& $a->b);
$v108 = $a ?? null;
    $v46 = ' thrown!';
    $v47 = ($v113 . $v46);
    $v48 = var_dump($v47);
}
