<?php
class Foo { }
$o = new Foo;

try {
    $o++;
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
    var_dump($o);
}
try {
    $o--;
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
    var_dump($o);
}
try {
    ++$o;
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
    var_dump($o);
}
try {
    --$o;
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
    var_dump($o);
}
?>
