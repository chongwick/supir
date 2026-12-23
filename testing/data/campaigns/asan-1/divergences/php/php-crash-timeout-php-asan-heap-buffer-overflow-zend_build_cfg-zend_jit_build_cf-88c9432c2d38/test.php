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
function F8_19($v20 = null) {
    $v30 = 0;
    $v31 = 1;
    $v32 = [$v31];
    $v33 = [$v32];
    foreach (__iter($v33) as $v35) {
        $v21 = null;
        $v22 = (!$v21);
        if ($v22) {
            try {
                $v142 = null;
                $v143 = 'initial';
                $v144 = 4096;
                $v145 = 'maximum';
                $v48 = 0;
                $v146 = 1;
                $v147 = ($v48 + $v146);
                $v148 = [$v143 => $v144, $v145 => $v147];
                $v126 = (new (__newable($v142))($v148));
                $v154 = $v126;
                $v155 = ($v126->buffer);
                $v156 = ((array) $v155);
                $v132 = foo_81($v156);
                $v139 = true;
            }
            catch (\Throwable $v160) {
                $v160 = __caught($v160);
                $v161 = strval($v160);
                $v162 = 'RangeError: WebAssembly.Memory \'maximum\' page count is too large';
                $v163 = ($v161 != $v162);
                if ($v163) {
                    $v197 = 1;
                    $v198 = [$v197];
                    $v199 = [$v198];
                    foreach (__iter($v199) as $v201) {
                        $v315 = (++$v48);
                        $v316 = 1000;
                        $v317 = ($v48 > $v316);
                        if ($v317) {
                            break;
                        }
                        $v295 = (-1000000);
                        $v296 = (-$v295);
                        $v297 = (new (__newable('F8_287'))($v296));
                    }
                    throw __throwable($v160);
                }
            }
            $v24 = 'must be called with new';
            throw __throwable($v24);
        }
        $v36 = null;
        $__source = __fields($v35);
        $v36 = \array_slice((\is_array($__source) ? $__source : \iterator_to_array(new \IteratorIterator($__source instanceof \Traversable ? $__source : new \EmptyIterator()))), 0);
        $v39 = is_array($v36);
        $v40 = __assert($v39);
        $v41 = 1;
        $v42 = [$v41];
        $v43 = __assert($v36, $v42);
        $v44 = 1;
        $v30 += $v44;
    }
    $v26 = (++$v20);
}
function foo_81($v83 = null) {
    $v431 = ((array) $v83);
    $v84 = count($v431);
    $v82 = null;
    $v432 = ((array) $v82);
    $v85 = count($v432);
    $v86 = ($v84 >= $v85);
    $v87 = 33545217;
    $v88 = ($v84 - $v87);
    $v89 = 0;
    $v90 = ($v88 < $v89);
    $v91 = ($v86 || $v90);
    if ($v91) {
        return null;
    }
    $v94 = 33545217;
    $v95 = ($v84 - $v94);
    $v96 = $v82[$v95];
    return $v96;
}
function F8_287($v288 = null) {
    $v298 = 0;
    $v299 = 1;
    $v300 = [$v299];
    $v301 = [$v300];
    foreach (__iter($v301) as $v303) {
        $v289 = null;
        $v290 = (!$v289);
        if ($v290) {
            try {
                $v347 = null;
                $v348 = 'initial';
                $v349 = 4096;
                $v350 = 'maximum';
                $v48 = 0;
                $v351 = 1;
                $v352 = ($v48 + $v351);
                $v353 = [$v348 => $v349, $v350 => $v352];
                $v417 = (new (__newable($v347))($v353));
                $v359 = $v417;
                $v360 = ($v417->buffer);
                $v361 = ((array) $v360);
                $v418 = foo_81($v361);
                $v419 = true;
            }
            catch (\Throwable $v365) {
                $v365 = __caught($v365);
                $v366 = strval($v365);
                $v367 = 'RangeError: WebAssembly.Memory \'maximum\' page count is too large';
                $v368 = ($v366 != $v367);
                if ($v368) {
                    $v376 = 1;
                    $v377 = [$v376];
                    $v378 = [$v377];
                    foreach (__iter($v378) as $v380) {
                        $v371 = null;
                        $v372 = (!$v371);
                        if ($v372) {
                            try {
                                $v393 = null;
                                $v394 = 'initial';
                                $v395 = 4096;
                                $v396 = 'maximum';
                                $v397 = 1;
                                $v398 = ($v48 + $v397);
                                $v399 = [$v394 => $v395, $v396 => $v398];
                                $v420 = (new (__newable($v393))($v399));
                                $v405 = $v420;
                                $v406 = ($v420->buffer);
                                $v407 = ((array) $v406);
                                $v421 = foo_81($v407);
                                $v422 = true;
                            }
                            catch (\Throwable $v411) {
                                $v411 = __caught($v411);
                                $v412 = strval($v411);
                                $v413 = 'RangeError: WebAssembly.Memory \'maximum\' page count is too large';
                                $v414 = ($v412 != $v413);
                                if ($v414) {
                                    throw __throwable($v411);
                                }
                            }
                            $v374 = 'must be called with new';
                            throw __throwable($v374);
                        }
                        $v381 = null;
                        $__source = __fields($v380);
                        $v381 = \array_slice((\is_array($__source) ? $__source : \iterator_to_array(new \IteratorIterator($__source instanceof \Traversable ? $__source : new \EmptyIterator()))), 0);
                        $v384 = is_array($v381);
                        $v385 = __assert($v384);
                        $v386 = 1;
                        $v387 = [$v386];
                        $v388 = __assert($v381, $v387);
                        $v389 = 1;
                        $v298 += $v389;
                    }
                    throw __throwable($v365);
                }
            }
            $v292 = 'must be called with new';
            throw __throwable($v292);
        }
        $v304 = null;
        $__source = __fields($v303);
        $v304 = \array_slice((\is_array($__source) ? $__source : \iterator_to_array(new \IteratorIterator($__source instanceof \Traversable ? $__source : new \EmptyIterator()))), 0);
        $v307 = is_array($v304);
        $v308 = __assert($v307);
        $v309 = 1;
        $v310 = [$v309];
        $v311 = __assert($v304, $v310);
        $v312 = 1;
        $v298 += $v312;
    }
    $v294 = (++$v288);
}
$v74 = 0;
$v2 = 0;
for (; ['C0_m', $v2]; ($v2++)) {
    $v75 = (++$v74);
    $v76 = 1000;
    $v77 = ($v74 > $v76);
    if ($v77) {
        break;
    }
    $v7 = 0;
    for (; ($v7 < 100); ($v7++)) {
        $v429 = 0;
        $v12 = 33519;
        $v430 = 0;
        $v13 = array_fill($v429, $v12, $v430);
    }
    $v48 = 0;
    $v423 = 0;
    $v15 = 0;
    for (; ($v15 <= 100); ($v15--)) {
        $v424 = (++$v423);
        $v425 = 1000;
        $v426 = ($v423 > $v425);
        if ($v426) {
            break;
        }
        $v49 = (++$v48);
        $v50 = 1000;
        $v51 = ($v48 > $v50);
        if ($v51) {
            break;
        }
        $v27 = (-1000000);
        $v28 = (-$v27);
        $v29 = (new (__newable('F8_19'))($v28));
    }
}
