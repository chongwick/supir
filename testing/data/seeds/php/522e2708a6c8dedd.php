<?php
class C {
    public int $a = 1;
}
$reflector = new ReflectionClass(C::class);
$obj = $reflector->newLazyProxy(function ($obj) {
    static $counter = 0;
    throw new Error('nope ' . ($counter++));
});
$recursiveArrayIterator = new RecursiveArrayIterator($obj);
try {
    var_dump($recursiveArrayIterator->current());
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump($recursiveArrayIterator->current());
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    $recursiveArrayIterator->next();
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump($recursiveArrayIterator->current());
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
