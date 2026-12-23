<?php
$z = unserialize('O:1:"A":0:{}');
try {
    var_dump($z->e.=0);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump(++$z->x);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump($z->y++);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$y = array(PHP_INT_MAX => 0);
try {
    var_dump($y[] .= 0);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump(++$y[]);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump($y[]++);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
