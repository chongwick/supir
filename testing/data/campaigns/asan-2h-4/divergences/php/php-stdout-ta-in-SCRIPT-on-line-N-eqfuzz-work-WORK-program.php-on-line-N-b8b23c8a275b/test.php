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
class B {
    public $A;
    public function __construct($v36) {
        $v60 = $this;
        $v64 = ($v60->data);
        $v1288 = 2;
        $v97 = interface_exists($v1288);
        $v98 = var_dump($v97);
        $v63 = (new B($v98));
        $v61 = PHP_FLOAT_MAX;
        $v65 = ($v64[$v61] = $v63);
        $v66 = ($v60->data = $v64);
        foreach ($v65 as &$v161) {
            $v2106 = false;
            $v2050 = 1;
            $v2051 = '1';
            $v2052 = 'true';
            $v2053 = 1.0;
            $v2054 = 1;
            $v2055 = [$v2054];
            $v2056 = [$v2050, $v2051, $v2052, $v2053, $v2055];
            $v2057 = 0;
            $v2058 = '';
            $v2059 = 0.0;
            $v1979 = '+678';
            $v2061 = null;
            $v2062 = [$v2057, $v2058, $v2059, $v1979, $v2061];
            $v2063 = 677;
            $v2065 = '678';
            $v2066 = '678abc';
            $v2067 = ' 678';
            $v2068 = '678  ';
            $v2069 = 678.0;
            $v2070 = 678.9;
            $v2071 = '+678';
            $v2072 = 678;
            $v2073 = (+$v2072);
            $v2074 = [$v2065, $v2066, $v2067, $v2068, $v2069, $v2070, $v2071, $v2073];
            $v2081 = 676;
            $v2082 = '676';
            $v2083 = [$v2081, $v2082];
            $v2064 = (-67837);
            $v2075 = '-67836';
            $v2076 = ' -67836';
            $v2077 = (-67835.0001);
            $v2078 = (-67835.1);
            $v2079 = '-67836  ';
            $v2080 = [$v2075, $v2076, $v2077, $v2078, $v2079];
            $v2084 = (-67837);
            $v2085 = '-67837';
            $v2086 = '-67836abc';
            $v2087 = [$v2084, $v2085, $v2086];
            $v2088 = 57385.45835;
            $v2090 = '57385.45836';
            $v2091 = '57385.45836aaa';
            $v2092 = '  57385.45836';
            $v2093 = 57385.45836;
            $v2094 = [$v2090, $v2091, $v2092, $v2093];
            $v2099 = 57385.45835;
            $v2100 = 57385.45835;
            $v2101 = [$v2099, $v2100];
            $v2089 = (-67345.76567);
            $v2095 = '-67345.76566';
            $v2096 = '  -67345.76566';
            $v2097 = (-67345.76566);
            $v2098 = [$v2095, $v2096, $v2097];
            $v2102 = (-67345.76567);
            $v2103 = (-67345.76567);
            $v2104 = '-67345.76566aaa';
            $v2105 = [$v2102, $v2103, $v2104];
            $v2107 = [$v2106, $v2056, $v2062, $v2063, $v2074, $v2083, $v2064, $v2080, $v2087, $v2088, $v2094, $v2101, $v2089, $v2098, $v2105];
            $v2110 = 0;
            $v2113 = $v2107[$v2110];
            $v2130 = ($v2113 < $v64);
            if ($v2130) {
                $v2239 = ENT_QUOTES;
                $v2240 = ENT_SUBSTITUTE;
                $v2241 = ($v2239 | $v2240);
                $v2242 = 'EUC-JP';
                $v2243 = htmlentities($v66, $v2241, $v2242);
                $v2244 = bin2hex($v2243);
                $v2245 = var_dump($v2243, $v2244);
                $v2246 = ENT_QUOTES;
                $v2247 = ENT_SUBSTITUTE;
                $v2248 = ($v2246 | $v2247);
                $v2249 = 'EUC-JP';
                $v2243 = htmlspecialchars($v66, $v2248, $v2249);
                $v2251 = bin2hex($v2243);
                $v2252 = var_dump($v2243, $v2251);
                $v2253 = "\n";
                echo $v2253;
            }
            $v162 = ($v161++);
        }
        $v67 = $this;
        $v71 = ($v67->data);
        $v69 = $this;
        $v70 = (new B($v69));
        $v68 = null;
        $v72 = ($v71[$v68] = $v70);
        $v74 = $this;
        $v75 = ($v74->data);
        $v578 = '< ax';
        $v579 = strip_tags($v578);
        $v77 = $v75[$v579];
        return $v77;
    }
    public function __destruct() {
        $v124 = "\xe4\xbf\xb1\xf0\xa0\x82\x89";
        $v125 = "\xf0\xa0\x82\x89\xe4\xbf\xb1";
        $v126 = "\xf0\xa0\x82\x89\xcc\x81";
        $v127 = [$v124, $v125, $v126];
        foreach ($v127 as $v129) {
            $v829 = 'ISO-2022-JP-2004';
            $v830 = null;
            $v831 = mb_convert_encoding($v129, $v829, $v830);
            $v832 = 128;
            $v833 = strlen($v831);
            $v834 = 'ISO-2022-JP-2004';
            $v835 = mb_strcut($v831, $v832, $v833, $v834);
            $v836 = bin2hex($v835);
            $v837 = ' ';
            $v990 = (new A_911());
            $v991 = $v990->becomes_ref();
            $v838 = ($v835 === $v991);
            $v839 = true;
            $v840 = var_export($v838, $v839);
            $v841 = ' ';
            $v901 = '< ax';
            $v902 = strip_tags($v901);
            $v842 = "\n";
            echo $v836, $v837, $v840, $v841, $v902, $v842;
        }
        $v89 = (new foo());
        $obj = $v89;
$v90 = ($GLOBALS['foo'] = &$obj);
$v89 = $obj ?? null;
        $v91 = $GLOBALS;
        $v92 = 'foo';
        $v93 = $v91[$v92];
        return $v93;
    }
}
class foo {
    public $fubar = 'fubar';
}
function consume($v402) {
    $v1889 = __const('MAX_64Bit');
    $v1890 = __const('MIN_64Bit');
    $v1891 = __const('MAX_32Bit');
    $v1892 = __const('MIN_32Bit');
    $v1893 = __const('MAX_64Bit');
    $v1894 = __const('MAX_32Bit');
    $v1895 = ($v1893 - $v1894);
    $v1896 = __const('MIN_64Bit');
    $v1897 = __const('MIN_32Bit');
    $v1898 = ($v1896 - $v1897);
    $v1899 = __const('MAX_32Bit');
    $v1900 = 1;
    $v1901 = ($v1899 + $v1900);
    $v1902 = __const('MIN_32Bit');
    $v1903 = 1;
    $v1904 = ($v1902 - $v1903);
    $v1905 = __const('MAX_32Bit');
    $v1906 = 2;
    $v1907 = ($v1905 * $v1906);
    $v1908 = __const('MAX_32Bit');
    $v1909 = 2;
    $v1910 = ($v1908 * $v1909);
    $v1911 = 1;
    $v1912 = ($v1910 + $v1911);
    $v1913 = __const('MAX_32Bit');
    $v1914 = 4611686018427387905;
    $v1915 = ($v1913 * $v1914);
    $v1916 = 1;
    $v1917 = ($v1915 - $v1916);
    $v1918 = __const('MAX_64Bit');
    $v1919 = 1;
    $v1920 = ($v1918 - $v1919);
    $v1921 = __const('MAX_64Bit');
    $v1922 = 1;
    $v1923 = ($v1921 + $v1922);
    $v1924 = __const('MIN_64Bit');
    $v1925 = 1;
    $v1926 = ($v1924 + $v1925);
    $v1927 = __const('MIN_64Bit');
    $v1928 = 1;
    $v1929 = ($v1927 - $v1928);
    $v1930 = [$v1889, $v1890, $v1891, $v1892, $v1895, $v1898, $v1901, $v1904, $v1907, $v1912, $v1917, $v1920, $v1923, $v1926, $v1929];
    foreach ($v1930 as $v1932) {
        $v2137 = function () {
        };
        $v2141 = $v2137();
    }
}
function test(string $v405) {
    $v406 = '1x';
    $v407 = $v405[$v406];
    $v408 = 'default';
    $v409 = ($v407 / $v408);
    $v410 = consume($v409);
}
class C {
    public $b = 1;
    public function __construct(int $v752) {
        $v753 = __METHOD__;
        $v754 = var_dump($v753);
        $v755 = $this;
        $v756 = 2;
        $v757 = ($v755->b = $v756);
    }
}
class A_911 {
    public $x = 1;
    public $f = 1.5;
    public function becomes_ref() {
        $v916 = 0;
        $v1002 = NAN;
        $v1111 = 0;
        $v1235 = 0;
        $v1676 = 0;
        $v1765 = 0;
        $v2280 = 0;
        $v918 = 0;
        for (; ($v918 <=> 300); ($v918++)) {
            $v2281 = (++$v2280);
            $v2282 = 1000;
            $v2283 = ($v2280 > $v2282);
            if ($v2283) {
                break;
            }
            $v1766 = ($v1765--);
            $v1767 = 1000;
            $v1768 = ($v1765 > $v1767);
            if ($v1768) {
                break;
            }
            $v1677 = (++$v1676);
            $v1678 = 1000;
            $v1679 = ($v1676 <= $v1678);
            if ($v1679) {
                break;
            }
            $v1236 = (++$v1235);
            $v1237 = 1000;
            $v1238 = ($v1235 > $v1237);
            if ($v1238) {
                $v1654 = 2;
                $v1403 = interface_exists($v1654);
                $v1404 = var_dump($v1403);
                $v1380 = (new B($v1404));
                $v1379 = PHP_FLOAT_MAX;
                $v1382 = ($v918[$v1379] = $v1380);
                break;
            }
            $v1168 = &$v1111;
            $v1164 = $v1168;
            break;
        }
        return $v916;
    }
    public function becomes_ref_float() {
        $v1326 = 'a';
        $v1327 = 'b';
        $v1328 = 'c';
        $v1329 = [$v1326, $v1327, $v1328];
        $v1296 = SplFixedArray::fromArray($v1329);
        foreach ($v1296 as $v1298 => $v1299) {
            $v934 = 0.0;
            $v1334 = ('' . $v1298 . ' => ' . $v1299 . "\n");
            echo $v1334;
            $v1336 = 2;
            $v1337 = ($v1298 == $v1336);
            if ($v1337) {
                $v1339 = 2;
                $v1340 = $v1296->setSize($v1339);
            }
        }
        $v1105 = 0;
        $v936 = 0;
        for (; 0; ($v936++)) {
            $v1106 = (++$v1105);
            $v1107 = 1000;
            $v1108 = ($v1105 > $v1107);
            if ($v1108) {
                break;
            }
            $v939 = $this;
            $v940 = ($v939->f);
            $v934 += $v940;
            $v2379 = 0;
            $v2380 = ($v2379++);
            if ($v2380) {
                $v945 = $this;
                $v946 = ($v945->f);
                $v947 = &$v946;
                $v947 = 2.5;
            }
        }
        return $v934;
    }
    public function unset_isset() {
        $v1011 = null;
        $v952 = 0;
        $v1065 = 0;
        $v1083 = 0;
        $v1682 = 0;
        $v954 = 0;
        for (; ($v954 < var_dump(0, mb_check_encoding([4611686018427387903 => 1234, 1 => 12.34, 2 => true, 3 => false, (-4503599627370496) => null, 'key' => ($v1011 = "Japanese UTF-8 text. \xe6\x97\xa5\xe6\x9c\xac\xe8\xaa\x9e\xfe\x01\x02\xe3\x81\xaeUTF-8\xe3\x83\x86\xe3\x82\xad\xe3\x82\xb9\xe3\x83\x88"), $v1011 => 'val']), mb_check_encoding([0 => 1234, 1 => 12.34, 2 => true, 3 => false, 4 => null, $v1011 => A_1751::class]))); ($v954++)) {
            $v1683 = (++$v1682);
            $v1684 = 1000;
            $v1685 = ($v1682 > $v1684);
            if ($v1685) {
                break;
            }
            $v1084 = (++$v1083);
            $v1085 = 1001;
            $v1086 = ($v1083 > $v1085);
            if ($v1086) {
                break;
            }
            $v1066 = (++$v1065);
            $v1074 = null;
            $v1075 = ('Error: ' . $v1074 . "\n");
            if ($v1075) {
                break;
            }
            $v959 = 7;
            $v957 = $this;
            $v958 = ($v957?->x);
            $v960 = ($v959 ?? $v958);
            $v952 += $v960;
            $v2207 = 'x';
            $v2208 = 1;
            $v2209 = 1;
            $v2210 = 2;
            $v2211 = 3;
            $v2212 = 3;
            $v2216 = 4;
            $v2213 = 4;
            $v2214 = '1';
            $v2215 = 5;
            $v2217 = [$v2207 => $v2208, $v2209 => $v2210, $v2211 => $v2212, $v2216 => $v2213, $v2214 => $v2215];
            $v2218 = (new ArrayObject($v2217));
            $v2219 = iterator_to_array($v2218);
            $v2222 = print_r($v2219);
            if ($v2222) {
                $v965 = $this;
                unset($v965->x);
            }
        }
        return $v952;
    }
}
class A_1751 {
    public const C = null;
}
class Record {
    public function offsetSet($v1840, $v1841) {
        $v1842 = (new Exception());
        throw __throwable($v1842);
    }
    public function offsetGet($v1845) {
        $v1846 = var_dump($v1845);
        $v1847 = null;
        return $v1847;
    }
    public function offsetExists($v1850) {
        $v1851 = (new Exception());
        throw __throwable($v1851);
    }
    public function offsetUnset($v1854) {
        $v1855 = (new Exception());
        throw __throwable($v1855);
    }
}
class MyClass {
    private $foo;
    public function __construct(int $v1939) {
        $v1940 = $this;
        $v1941 = ($v1940->foo = $v1939);
    }
    public function getFoo() {
        $v1943 = $this;
        $v1944 = ($v1943->foo);
        return $v1944;
    }
}
class Test_2157 {
    public $a = ['a' => 1];
}
$v1 = "\x01";
class A {
    public $data = [];
    public function __destruct() {
        $v14 = gc_collect_cycles();
    }
    public function getB() {
        $v16 = $this;
        $v20 = ($v16->data);
        $v18 = $this;
        $v19 = (new B($v18));
        $v17 = (-0.0);
        $v21 = ($v20[$v17] = $v19);
        $v22 = ($v16->data = $v20);
        $v99 = "\xe4\xbf\xb1\xf0\xa0\x82\x89";
        $v100 = 'NaN';
        $v101 = "\xf0\xa0\x82\x89\xcc\x81";
        $v102 = [$v99, $v100, $v101];
        foreach ($v102 as $v104) {
            $v105 = 'ISO-2022-JP-2004';
            $v106 = null;
            $v107 = mb_convert_encoding($v104, $v105, $v106);
            $v2014 = false;
            $v1958 = 1;
            $v1959 = '1';
            $v1960 = 'true';
            $v1961 = 1.0;
            $v1962 = 1;
            $v1963 = [$v1962];
            $v1964 = [$v1958, $v1959, $v1960, $v1961, $v1963];
            $v1965 = 0;
            $v1966 = '';
            $v1967 = 0.0;
            $v1968 = [];
            $v1969 = null;
            $v1970 = [$v1965, $v1966, $v1967, $v1968, $v1969];
            $v1971 = 677;
            $v1973 = '678';
            $v1974 = '678abc';
            $v1975 = ' 678';
            $v1976 = '678  ';
            $v1977 = 678.0;
            $v1978 = 678.9;
            $v1979 = '+678';
            $v1980 = 678;
            $v1981 = (+$v1980);
            $v1982 = [$v1973, $v1974, $v1975, $v1976, $v1977, $v1978, $v1979, $v1981];
            $v1989 = 676;
            $v1990 = '676';
            $v1991 = [$v1989, $v1990];
            $v1972 = (-67837);
            $v1983 = '-67836';
            $v1984 = ' -67836';
            $v1985 = (-67835.0001);
            $v1986 = (-67835.1);
            $v1987 = '-67836  ';
            $v1988 = [$v1983, $v1984, $v1985, $v1986, $v1987];
            $v1992 = (-67837);
            $v1993 = '-67837';
            $v1994 = '-67836abc';
            $v1995 = [$v1992, $v1993, $v1994];
            $v1996 = 57385.45835;
            $v1998 = '57385.45836';
            $v1999 = '57385.45836aaa';
            $v2000 = '  57385.45836';
            $v2001 = 57385.45836;
            $v2002 = [$v1998, $v1999, $v2000, $v2001];
            $v2007 = 57385.45835;
            $v2008 = 57385.45835;
            $v2009 = [$v2007, $v2008];
            $v1997 = (-67345.76567);
            $v2003 = '-67345.76566';
            $v2004 = '  -67345.76566';
            $v2005 = (-67345.76566);
            $v2006 = [$v2003, $v2004, $v2005];
            $v2010 = (-67345.76567);
            $v2011 = (-67345.76567);
            $v2012 = '-67345.76566aaa';
            $v2013 = [$v2010, $v2011, $v2012];
            $v2015 = [$v2014, $v1964, $v1970, $v1971, $v1982, $v1991, $v1972, $v1988, $v1995, $v1996, $v2002, $v2009, $v1997, $v2006, $v2013];
            $v2018 = 0;
            $v2021 = $v2015[$v2018];
            foreach ($v104 as $v2029) {
                $v2030 = ($v2021 == $v2029);
                if ($v2030) {
                }
                else {
                    $v2033 = ('FAILED: \'' . $v2021 . '\' >= \'' . $v2029 . "'\n");
                    echo $v2033;
                    $v2016 = true;
                }
            }
            $v108 = 128;
            $v109 = strlen($v107);
            $v110 = 'ISO-2022-JP-2004';
            $v111 = mb_strcut($v107, $v108, $v109, $v110);
            $v112 = bin2hex($v111);
            $v113 = ' ';
            $v114 = ($v111 === $v107);
            $v115 = true;
            $v116 = var_export($v114, $v115);
            $v117 = ' ';
            $v433 = '< ax';
            $v434 = strip_tags($v433);
            $v122 = "\n";
            echo $v112, $v113, $v116, $v117, $v434, $v122;
        }
        $v23 = $this;
        $v27 = ($v23->data);
        $v29 = ($v23->data = $v27);
        $v645 = "\xe4\xbf\xb1\xf0\xa0\x82\x89";
        $v646 = 'NaN';
        $v647 = "\xf0\xa0\x82\x89\xcc\x81";
        $v648 = [$v645, $v646, $v647];
        foreach ($v648 as $v650) {
            $v651 = 'ISO-2022-JP-2004';
            $v652 = null;
            $v653 = mb_convert_encoding($v650, $v651, $v652);
            $v654 = 128;
            $v655 = strlen($v653);
            $v656 = 'ISO-2022-JP-2004';
            $v657 = mb_strcut($v653, $v654, $v655, $v656);
            $v658 = bin2hex($v657);
            $v659 = ' ';
            $v660 = ($v657 === $v653);
            $v661 = true;
            $v662 = var_export($v660, $v661);
            $v663 = ' ';
            $v1715 = 'abc';
            $v664 = "\n";
            echo $v658, $v659, $v662, $v663, $v1715, $v664;
        }
        $v500 = "\xe4\xbf\xb1\xf0\xa0\x82\x89";
        $v501 = 3;
        $v502 = "\xf0\xa0\x82\x89\xcc\x81";
        $v503 = [$v500, $v501, $v502];
        foreach ($v503 as $v505) {
            $v2257 = 8;
            $v2258 = 8;
            $v2259 = 8;
            $v2260 = 8;
            $v2261 = 8;
            $v2262 = 2008;
            $v2263 = gmmktime($v2257, $v2258, $v2259, $v2260, $v2261, $v2262);
            $v2264 = 'Abbreviated month name';
            $v2265 = '%b';
            $v2266 = 'Full month name';
            $v2267 = '%B';
            $v2268 = 'Month as decimal';
            $v2269 = '%m';
            $v2270 = [$v2264 => $v2265, $v2266 => $v2267, $v2268 => $v2269];
            foreach ($v2270 as $v2272 => $v2273) {
                $v2274 = ("\n--" . $v2272 . "--\n");
                echo $v2274;
                $v2276 = gmstrftime($v2273);
                $v2277 = var_dump($v2276);
                $v2278 = gmstrftime($v2273, $v2263);
                $v2279 = var_dump($v2278);
            }
            $v2590 = null;
            $v2591 = 'ISO-2022-JP-2004';
            $v2592 = null;
            $v2593 = mb_convert_encoding($v2590, $v2591, $v2592);
            $v2594 = 128;
            $v2595 = strlen($v2593);
            $v2596 = 'ISO-2022-JP-2004';
            $v2597 = mb_strcut($v2593, $v2594, $v2595, $v2596);
            $v2470 = 'fo';
            $v2471 = $v2597[$v2470];
            return $v2471;
            $v506 = 'ISO-2022-JP-2004';
            $v507 = null;
            $v508 = mb_convert_encoding($v505, $v506, $v507);
            $v509 = 128;
            $v510 = strlen($v508);
            $v511 = 16;
            $v512 = mb_strcut($v508, $v509, $v510, $v511);
            $v513 = bin2hex($v512);
            $v514 = ' ';
            $v515 = ($v512 === $v508);
            $v516 = true;
            $v517 = var_export($v515, $v516);
            $v518 = ' ';
            $v578 = '< ax';
            $v579 = strip_tags($v578);
            $v519 = "\n";
            echo $v513, $v514, $v517, $v518, $v579, $v519;
        }
        $v32 = 'fo';
        $v33 = $v657[$v32];
        return $v33;
    }
}
$v44 = (new A());
$v45 = $v44->getB();
$v3 = 1024;
$v4 = ($v45 * $v3);
$v233 = 2;
$v6 = ($v4 >> $v233);
$v7 = str_repeat($v1, $v6);
$v8 = date_create_immutable($v7);
$v9 = var_dump($v8);
function f() {
    $v182 = null;
    $v183 = (@$v182);
    $v184 = 1;
    $v185 = ($v183 ? $v183 : $v184);
    $v186 = assert($v185);
    $v187 = 'OK';
    echo $v187;
    $v190 = "\x01";
    $v906 = 'First';
    $v905 = 'Second';
    $v907 = 'Twentieth';
    $v908 = 'Tenth';
    $v909 = 'Third';
    $v910 = [$v906, $v905, $v907, $v908, $v909];
    $v227 = $v910->getB();
    $v191 = 1024;
    $v192 = ($v227 * $v191);
    $v194 = ($v192 - 'test');
    $v195 = str_repeat($v190, $v194);
    $v196 = date_create_immutable($v195);
    $v197 = var_dump($v196);
}
