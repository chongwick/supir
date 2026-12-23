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
class foo {
    public $arr = ['testfunc'];
    public function bar() {
        $v67 = 16;
        $v68 = 200;
        $v69 = f($v67, $v68);
        $v13 = 'testvalue';
        $v14 = $v69($v13);
    }
}
function f(int $v24, int $v25) {
    $v26 = 0;
    $v27 = ($v24 < $v26);
    if ($v27) {
        $v29 = (-1);
        return $v29;
    }
    $v81 = null;
    $v88 = 2;
    $v89 = ($v81 >> $v88);
    $v119 = 0;
    $v188 = 0;
    $v213 = 0;
    $v576 = 0;
    $v92 = (-1);
    for (; (ini_set('opcache.jit', ($_GET)['jit']) <= 1); (++$v92)) {
        $v577 = (++$v576);
        $v578 = 1000;
        $v579 = ($v576 > $v578);
        if ($v579) {
            break;
        }
        $v214 = (++$v213);
        $v559 = null;
        $v573 = $v559->getMessage();
        if ($v573) {
            break;
        }
        $v202 = gen();
        $v189 = (++$v202);
        $v190 = 1000;
        $v191 = ($v188 > $v190);
        if ($v191) {
            break;
        }
        $v120 = (++$v119);
        $v125 = 0;
        $v536 = 0;
        $v96 = 0;
        for (; 1000; (++$v96)) {
            $v537 = (++$v536);
            $v538 = 1000;
            $v539 = ($v536 > $v538);
            if ($v539) {
                break;
            }
            $v126 = (++$v125);
            $v521 = ': ';
            if ($v521) {
                break;
            }
            $v98 = ($v89 + $v92);
            $v99 = 0;
            $v100 = ($v98 < $v99);
            if ($v100) {
                continue;
            }
            $v103 = 4;
            $v104 = ($v98 >= $v103);
            if ($v104) {
                continue;
            }
            $v107 = 2;
            $v108 = ($v98 > $v107);
            $v109 = 3;
            $v110 = ($v96 & $v109);
            $v111 = ($v108 | $v110);
            $v90 = ($v24 + $v111);
        }
    }
    $v31 = 2;
    $v32 = ($v24 >> $v31);
    $v33 = (-INF);
    $v35 = (-1);
    for (; ($v35 <= 1); (++$v35)) {
        $v598 = 0;
        $v802 = 0;
        $v39 = 0;
        for (; 3; (++$v39)) {
            $v803 = (++$v802);
            $v804 = 1000;
            $v805 = ($v802 > $v804);
            if ($v805) {
                break;
            }
            $v599 = (++$v598);
            $v719 = 6;
            if ($v719) {
                break;
            }
            $v179 = (new MySplObjectStorage());
            $v41 = ($v32 + $v179);
            $v229 = 1;
            $v230 = 2;
            $v231 = 3;
            $v232 = 4;
            $v233 = test($v229, $v230, x: $v231, y: $v232);
            if ($v233) {
                continue;
            }
            $v46 = 4;
            $v47 = ($v41 >= $v46);
            if ($v47) {
                continue;
            }
            $v164 = '/[\\s, ]+/';
            $v165 = 'x yy,zzz';
            $v166 = 2;
            $v167 = preg_split($v164, $v165, $v166);
            $v33 += $v167;
        }
    }
    return $v33;
}
class MySplObjectStorage extends SplObjectStorage {
    public $unused = 123;
}
function gen() {
    if (false) {
        yield;
    }
    $v196 = 0;
    $v197 = (yield $v196);
    $v198 = gen();
    $v199 = (yield from $v198);
}
function test($v220, ...$v221) {
    $v222 = debug_backtrace();
    $v223 = var_dump($v222);
    $v224 = debug_print_backtrace();
    $v225 = 'Test';
    $v226 = (new Exception($v225));
    throw __throwable($v226);
}
function testfunc($v3) {
}
$v414 = null;
$v416 = 0;
$v417 = ($v414 < $v416);
if ($v417) {
}
$v606 = 5;
$v607 = 55;
$v612 = 6;
$v608 = 66;
$v613 = 7;
$v609 = 22;
$v614 = 8;
$v610 = 33;
$v615 = 9;
$v611 = 11;
$v616 = [$v606 => $v607, $v612 => $v608, $v613 => $v609, $v614 => $v610, $v615 => $v611];
$v617 = 'a';
$v618 = "\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9\xc3\xa9";
$v622 = 0;
$v619 = 'banana';
$v620 = 'c';
$v621 = 'apple';
$v623 = [$v617 => $v618, $v622 => $v619, $v620 => $v621];
$v624 = 1;
$v625 = 2;
$v626 = 3;
$v627 = 4;
$v628 = 5;
$v629 = 6;
$v630 = [$v624, $v625, $v626, $v627, $v628, $v629];
$v636 = 0;
$v631 = 'first';
$v632 = 5;
$v633 = 'second';
$v634 = 1;
$v635 = 'third';
$v637 = [$v636 => $v631, $v632 => $v633, $v634 => $v635];
$v647 = 0;
$v638 = 1;
$v648 = 1;
$v639 = 1;
$v640 = 8;
$v641 = 1;
$v642 = 4;
$v643 = 1;
$v649 = 9;
$v644 = 19;
$v645 = 3;
$v646 = 13;
$v650 = [$v647 => $v638, $v648 => $v639, $v640 => $v641, $v642 => $v643, $v649 => $v644, $v645 => $v646];
$v651 = 'bar';
$v652 = 'baz';
$v653 = 'foo';
$v654 = 1;
$v655 = [$v651 => $v652, $v653 => $v654];
$v656 = 'a';
$v657 = 1;
$v658 = 'b';
$v659 = 'e';
$v660 = 2;
$v661 = 'f';
$v662 = 3;
$v663 = [$v659 => $v660, $v661 => $v662];
$v664 = 'c';
$v665 = 'g';
$v666 = 4;
$v667 = [$v665 => $v666];
$v668 = 'd';
$v669 = 5;
$v670 = [$v656 => $v657, $v658 => $v663, $v664 => $v667, $v668 => $v669];
$v671 = [$v616, $v623, $v630, $v637, $v650, $v655, $v670];
$v672 = 1;
foreach ($v671 as $v676) {
    $v677 = ("\n-- Iteration " . $v672 . " --\n");
    echo $v677;
    $v679 = "- With default sort flag -\n";
    echo $v679;
    $v681 = $v676;
    $v682 = krsort($v681);
    $v683 = var_dump($v682);
    $v684 = var_dump($v681);
    $v685 = "- Sort flag = SORT_REGULAR -\n";
    echo $v685;
    $v681 = $v676;
    $v688 = SORT_REGULAR;
    $v689 = krsort($v681, $v688);
    $v690 = var_dump($v689);
    $v691 = var_dump($v681);
    $v692 = ($v672++);
}
$v15 = (new foo());
$v16 = $v15->bar();
