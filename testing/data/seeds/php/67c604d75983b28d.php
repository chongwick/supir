<?php

$foo = new class {
    public int $bar = PHP_INT_MAX;
};

try {
    $foo->bar++;
} catch(Throwable $t) {
    echo $t::class, ': ', $t->getMessage(), "\n";
}

var_dump($foo);

try {
    $foo->bar += 1;
} catch(Throwable $t) {
    echo $t::class, ': ', $t->getMessage(), "\n";
}

var_dump($foo);

try {
    ++$foo->bar;
} catch(Throwable $t) {
    echo $t::class, ': ', $t->getMessage(), "\n";
}

var_dump($foo);

try {
    $foo->bar = $foo->bar + 1;
} catch(Throwable $t) {
    echo $t::class, ': ', $t->getMessage(), "\n";
}

var_dump($foo);
?>
