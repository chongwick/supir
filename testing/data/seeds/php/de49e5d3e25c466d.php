<?php

class Foo {
    public static int $bar = PHP_INT_MAX;
};

try {
    Foo::$bar++;
} catch(Throwable $t) {
    echo $t::class, ': ', $t->getMessage(), "\n";
}

var_dump(Foo::$bar);

try {
    Foo::$bar += 1;
} catch(Throwable $t) {
    echo $t::class, ': ', $t->getMessage(), "\n";
}

var_dump(Foo::$bar);

try {
    ++Foo::$bar;
} catch(Throwable $t) {
    echo $t::class, ': ', $t->getMessage(), "\n";
}

var_dump(Foo::$bar);

try {
    Foo::$bar = Foo::$bar + 1;
} catch(Throwable $t) {
    echo $t::class, ': ', $t->getMessage(), "\n";
}

var_dump(Foo::$bar);

?>
