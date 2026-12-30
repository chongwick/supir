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
$v182 = 24;
$x = $v182;
$v183 = ([&$x]);
$v182 = $x ?? null;
$v1 = $v183;
class Bar {
    public function Bar() {
        $v177 = "ok\n";
        echo $v177;
    }
}
$v184 = preg_last_error();
$v2 = $v184;
$v185 = 'a';
$v186 = 'b';
$v187 = 'c';
$v188 = [$v186, $v187];
$v189 = [$v185, $v188];
$v190 = (new ArrayIterator($v189));
$v191 = '/Array/';
$v192 = (new RegexIterator($v190, $v191));
$v193 = [$v192];
$v3 = $v193;
$v4 = $v2;
$v5 = ($v2 . $v3);
$v6 = ($v2 . $v3);
$v12 = (new (__newable($v2))());
$v13 = $v12;
$v7 = 'm';
$v8 = 'sc';
$v9 = 'm';
$v10 = 'c';
$v11 = [$v7, $v8, $v9, $v10];
$v14 = __assert($v13, $v11);
$v194 = 'foo';
$v195 = 'ff';
$v196 = hex2bin($v195);
$v197 = 'bar';
$v198 = [$v194, $v196, $v197];
$v1 = $v198;
#[\AllowDynamicProperties]
class B_129 {
}
$v130 = B_129::class;
$v134 = $v130();
$v135 = true;
$v136 = false;
$v137 = ($v134 ? $v135 : $v136);
$v200 = '%%+d = \'%+d\'';
$v199 = (-43951789);
$v201 = sprintf($v200, $v199);
$v2 = $v201;
$v202 = 'a';
$v203 = $v202;
$v208 = (${$v203} ?? null);
$v206 = (${$v202} ?? null);
$v205 = 'test';
$v204 = (++$v202);
$v207 = ($v206[$v204] = $v205);
$v209 = ($v208 . $v207);
$v210 = (${$v203} = $v209);
$v17 = $v210;
$v211 = 0;
$v212 = ($v211++);
$v18 = $v212;
$v19 = ($v18 . $v17);
$v20 = $v2;
$v21 = ($v2 . $v18);
$v29 = (new (__newable($v2))());
$v30 = $v29;
$v22 = 'm0';
$v23 = 'm1';
$v24 = 'sc';
$v25 = 'm0';
$v26 = 'm1';
$v27 = 'c';
$v28 = [$v22, $v23, $v24, $v25, $v26, $v27];
$v31 = __assert($v30, $v28);
$v32 = ($v2 . $v3);
$v41 = (new (__newable($v2))());
$v42 = $v41;
$v33 = 'm';
$v34 = 'm0';
$v35 = 'm1';
$v36 = 'sc';
$v37 = 'm0';
$v38 = 'm1';
$v39 = 'c';
$v40 = [$v33, $v34, $v35, $v36, $v37, $v38, $v39];
$v43 = __assert($v42, $v40);
$v44 = ($v2 . $v18);
$v53 = (new (__newable($v2))());
$v54 = $v53;
$v45 = 'm';
$v46 = 'm0';
$v47 = 'm1';
$v48 = 'sc';
$v49 = 'm0';
$v50 = 'm1';
$v51 = 'c';
$v52 = [$v45, $v46, $v47, $v48, $v49, $v50, $v51];
$v55 = __assert($v54, $v52);
$v214 = 42;
$v215 = [$v214];
$v216 = [$v215];
$v213 = 24;
$x = $v213;
$v217 = ([&$x]);
$v213 = $x ?? null;
$v218 = [$v217];
$v219 = array_replace_recursive($v216, $v218);
unset($v219);
$v220 = null;
$v1 = $v220;
$v221 = 'a';
$v222 = (${$v221} ?? null);
$v2 = $v222;
$v223 = __METHOD__;
$v17 = $v223;
$v224 = "Emoji (\xe2\x98\xb0): ";
$v225 = "\xe2\x98\xb0";
$v226 = 'UTF-8';
$v227 = mb_strwidth($v225, $v226);
$v228 = ($v224 . $v227);
$v18 = $v228;
$v60 = $v18;
$v61 = $v2;
$v62 = ($v2 . $v3);
$v63 = ($v2 . $v18);
$v64 = ($v2 . $v18);
class Bar_168 {
    public function Bar() {
        $v170 = "ok\n";
        echo $v170;
    }
}
$v172 = (new Bar_168());
$v65 = 'm1';
$v66 = 'm0';
$v67 = 'm';
$v68 = 'sc';
$v69 = 'm1';
$v70 = 'm0';
$v71 = 'c';
$v72 = [$v65, $v66, $v67, $v68, $v69, $v70, $v71];
$v75 = __assert($v172, $v72);
