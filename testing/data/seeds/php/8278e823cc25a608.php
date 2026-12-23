<?php
class Foo { }
$o = new Foo;

try {
    $y = $o++;
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
    var_dump($o);
}
try {
    $y = $o--;
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
    var_dump($o);
}
try {
    $y = ++$o;
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
    var_dump($o);
}
try {
    $y = --$o;
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
    var_dump($o);
}
?>
