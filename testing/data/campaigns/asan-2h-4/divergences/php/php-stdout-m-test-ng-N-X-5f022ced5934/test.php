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
function test_170($v171) {
    $v225 = (isset($this) ? $this : null);
    $v226 = ($v225->prop = $v171);
}
class Foo {
    public function run() {
        $v358 = 'Bar';
        $v359 = 'getValue';
        $v360 = [$v358, $v359];
        $v361 = call_user_func($v360);
        return $v361;
    }
    public static function getValue(...$__rest) {
        $v364 = 'Foo';
        return $v364;
        try {
            $v1422 = 'string.toupper';
            $v1423 = 'filter_string_toupper';
            $v1424 = stream_filter_register($v1422, $v1423);
            $v1425 = var_dump($v1424);
        }
        catch (Throwable $v1427) {
            $v1428 = get_class($v1427);
            $v1429 = ': ';
            $v1430 = $v1427->getMessage();
            $v1431 = PHP_EOL;
            echo $v1428, $v1429, $v1430, $v1431;
        }
    }
}
class Bar extends Foo {
    public static function getValue(...$__rest) {
        $v367 = "r\x00";
        return $v367;
    }
}
class Anonymous1 {
    public function jsonSerialize() {
        $v380 = $GLOBALS;
        $v381 = 'obj';
        $v382 = $v380[$v381];
        $v383 = get_object_vars($v382);
        $v384 = var_dump($v383);
        $v385 = null;
        return $v385;
    }
}
class Anonymous1_493 {
    public function jsonSerialize() {
        $v495 = $GLOBALS;
        $v496 = 'obj';
        $v497 = $v495[$v496];
        $v498 = get_object_vars($v497);
        $v499 = var_dump($v498);
        $v1779 = __const('MIN_32Bit');
        return $v1779;
    }
}
function test_658($v659) {
    $v660 = var_dump($v659);
    try {
        $v691 = " \t\x00    ltrim test";
        $v683 = test_658($v691);
    }
    catch (Throwable $v685) {
        $v785 = null;
        $v788 = true;
        $v789 = print_r($v785, $v788);
        $v690 = test_658($v789);
        try {
            $v747 = '9223372036854775807';
            $v738 = test_658($v747);
            $v773 = 42;
            $v748 = get_class($v773);
            $v1860 = 'foobarbaz';
            $v750 = $v738->getMessage();
            $v751 = ' 42';
            echo $v748, $v1860, $v750, $v751;
        }
        catch (Throwable $v740) {
            $v745 = 0;
            $v746 = test_658($v745);
            try {
                $v754 = null;
                $v755 = test_693($v754);
            }
            catch (Throwable $v757) {
                $v762 = 0.0;
                $v758 = ': ';
                $v759 = $v757->getMessage();
                $v760 = "\n";
                echo $v762, $v758, $v759, $v760;
            }
            $v741 = get_class($v740);
            $v742 = ': ';
            $v743 = $v740->getMessage();
            $v763 = (new Bar_713());
            echo $v741, $v742, $v743, $v763;
        }
        $v687 = "\xf0\x9f\x98\x80";
        $v686 = get_class($v685);
        $v688 = $v685->getMessage();
        $v692 = 3;
        echo $v687, $v686, $v688, $v692;
    }
}
function test_693($v694) {
    $v695 = (isset($this) ? $this : null);
    $v696 = ($v695->prop = $v694);
}
class Foo_712 {
    public function run() {
        $v715 = 'Bar';
        $v716 = 'getValue';
        $v717 = [$v715, $v716];
        $v718 = call_user_func($v717);
        return $v718;
    }
    private static function getValue() {
        $v721 = 'Foo';
        return $v721;
    }
}
class Bar_713 extends Foo_712 {
    public function jsonSerialize() {
        $v1702 = $GLOBALS;
        $v1703 = 'obj';
        $v1704 = $v1702[$v1703];
        $v1705 = get_object_vars($v1704);
        $v1706 = var_dump($v1705);
        $v1707 = null;
        return $v1707;
    }
}
class Anonymous1_764 {
    public function jsonSerialize() {
        $v1214 = "r\x00";
        return $v1214;
    }
}
function test_793($v794) {
    $v795 = var_dump($v794);
    try {
        $v826 = " \t\x00    ltrim test";
        $v818 = test_793($v826);
    }
    catch (Throwable $v820) {
        try {
            $v882 = '9223372036854775807';
            $v873 = test_793($v882);
            $v908 = 42;
            $v883 = get_class($v908);
            $v884 = ': ';
            $v885 = $v873->getMessage();
            $v886 = ' 42';
            echo $v883, $v884, $v885, $v886;
        }
        catch (Throwable $v875) {
            $v880 = 0;
            $v881 = test_793($v880);
            try {
                $v889 = null;
                $v890 = test_828($v889);
            }
            catch (Throwable $v892) {
                $v897 = 0.0;
                $v893 = ': ';
                $v894 = $v892->getMessage();
                $v895 = "\n";
                echo $v897, $v893, $v894, $v895;
            }
            $v876 = get_class($v875);
            $v877 = ': ';
            $v878 = $v875->getMessage();
            $v898 = (new Bar_848());
            echo $v876, $v877, $v878, $v898;
        }
        $v822 = "\xf0\x9f\x98\x80";
        $v821 = get_class($v820);
        $v823 = $v820->getMessage();
        $v827 = 3;
        echo $v822, $v821, $v823, $v827;
    }
}
function test_828($v829) {
    $v830 = (isset($this) ? $this : null);
    $v831 = ($v830->prop = $v829);
}
class Foo_847 {
    public function run() {
        $v850 = 'Bar';
        $v851 = 'getValue';
        $v852 = [$v850, $v851];
        $v853 = call_user_func($v852);
        return $v853;
    }
    public static function getValue(...$__rest) {
        $v856 = 'Foo';
        return $v856;
    }
}
class Bar_848 extends Foo_847 {
    public static function getValue(...$__rest) {
        $v859 = "r\x00";
        return $v859;
    }
}
class Anonymous1_899 {
    public function jsonSerialize() {
        $v889 = null;
        $v905 = var_dump($v889);
        $v906 = null;
        return $v906;
    }
}
function test($v2) {
    $v3 = var_dump($v2);
    try {
        $v138 = " \t\x00    ltrim test";
        $v117 = test($v138);
    }
    catch (Throwable $v119) {
        $v651 = null;
        $v654 = true;
        $v655 = print_r($v651, $v654);
        $v137 = test($v655);
        try {
            $v805 = [];
            $v806 = test_793($v805);
            foreach ($v806 as $v920) {
                $v446 = '9223372036854775807';
                $v427 = test($v446);
                $v921 = false;
                $v922 = print_r($v920, $v921);
                $v923 = true;
                $v924 = print_r($v920, $v923);
                $v925 = ("\n" . $v924 . "\n");
                echo $v925;
            }
            $v502 = 42;
            $v463 = get_class($v502);
            $v464 = ': ';
            $v465 = $v427->getMessage();
            $v466 = ' 42';
            echo $v463, $v464, $v465, $v466;
        }
        catch (Throwable $v429) {
            $v444 = 0;
            $v445 = test($v444);
            try {
                $v469 = null;
                $v470 = test_170($v469);
            }
            catch (Throwable $v472) {
                $v477 = 0.0;
                $v473 = ': ';
                $v474 = $v472->getMessage();
                $v475 = "\n";
                echo $v477, $v473, $v474, $v475;
            }
            $v430 = get_class($v429);
            $v431 = ': ';
            $v432 = $v429->getMessage();
            $v492 = (new Bar());
            echo $v430, $v431, $v432, $v492;
        }
        $v121 = "\xf0\x9f\x98\x80";
        $v120 = get_class($v119);
        $v122 = $v119->getMessage();
        $v169 = 3;
        echo $v121, $v120, $v122, $v169;
    }
}
try {
    $v75 = "6854775807\x00";
    $v6 = test($v75);
    $v393 = 42;
    $v243 = get_class($v393);
    $v244 = '-1e1000';
    $v245 = $v6->getMessage();
    $v246 = ' 42';
    echo $v243, $v244, $v245, $v246;
}
catch (Throwable $v8) {
    $v45 = 0;
    $v46 = test($v45);
    try {
        $v670 = [];
        $v671 = test_658($v670);
        foreach ($v671 as $v785) {
            $v786 = false;
            $v787 = print_r($v785, $v786);
            $v788 = true;
            $v789 = print_r($v785, $v788);
            $v790 = ("\n" . $v789 . "\n");
            echo $v790;
        }
        $v339 = null;
        $v340 = test_170($v339);
    }
    catch (Throwable $v342) {
        $v354 = 0.0;
        $v343 = ': ';
        $v344 = $v342->getMessage();
        $v345 = "\n";
        echo $v354, $v343, $v344, $v345;
    }
    $v928 = null;
    $v929 = null;
    $v963 = 0;
    $v932 = 0;
    $__again931 = false;
    while (true) {
        if ($__again931) {
            $v949 = (!$v928);
            $v951 = 268369921;
            $v952 = 3.4028236692903845e+22;
            $v953 = ($v951 / $v952);
            $v954 = 6;
            $v955 = ($v953 * $v954);
            $v950 = 0;
            $v956 = ($v929[$v950] .= $v955);
            $v928 = ($v949 + $v956);
            $v928 = ($v928 + $v928);
            $v928 = ($v928 + $v928);
            $v960 = ($v928 + $v928);
            $v961 = ($v932 + $v960);
        }
        $__again931 = true;
        if (!$v932->getMessage()) {
            break;
        }
        $v964 = (++$v963);
        $v965 = 1000;
        $v966 = ($v963 > $v965);
        if ($v966) {
            break;
        }
        $v935 = (!$v928);
        $v936 = 74444444;
        $v937 = 444;
        $v938 = ($v936 - $v937);
        $v939 = 4;
        $v940 = ($v8++);
        $v941 = ($v939 - $v940);
        $v942 = ($v938 >> $v941);
        $v928 &= $v942;
        $v928 = ($v935 + $v928);
        $v945 = 14;
        $v946 = ($v8 > $v945);
        if ($v946) {
            break;
        }
    }
    $v9 = get_class($v8);
    $v10 = ': ';
    $v11 = $v8->getMessage();
    $v369 = (new Bar());
    echo $v9, $v10, $v11, $v369;
}
try {
    $v1418 = [];
    $v1419 = test($v1418);
    $v25 = [];
    $v26 = test($v25);
    try {
        $v515 = [];
        $v516 = test($v515);
    }
    catch (Throwable $v509) {
        $v519 = get_class($v509);
        $v520 = ': ';
        $v521 = $v509->getMessage();
        $v522 = ' 42';
        echo $v519, $v520, $v521, $v522;
        foreach ($v26 as $v651) {
            $v652 = false;
            $v653 = print_r($v651, $v652);
            $v654 = true;
            $v655 = print_r($v651, $v654);
            $v656 = ("\n" . $v655 . "\n");
            echo $v656;
        }
    }
}
catch (Throwable $v8) {
    $v29 = get_class($v8);
    $v30 = ': ';
    $v31 = $v8->getMessage();
    $v32 = ' 42';
    echo $v29, $v30, $v31, $v32;
}
