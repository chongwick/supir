<?php

try {
    $a = new ReflectionFunction(array(1, 2, 3));
    echo "exception not thrown.".PHP_EOL;
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}
try {
    $a = new ReflectionFunction('nonExistentFunction');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    $a = new ReflectionFunction();
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}
try {
    $a = new ReflectionFunction(1, 2);
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}
try {
    $a = new ReflectionFunction([]);
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}

?>
