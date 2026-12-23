<?php

class C {
    public static $p;
}

try {
    new ReflectionProperty();
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}
try {
    new ReflectionProperty('C::p');
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}

try {
    new ReflectionProperty('C', 'p', 'x');
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}

?>
