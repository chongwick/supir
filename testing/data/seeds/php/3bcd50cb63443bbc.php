<?php

try {
    new ReflectionMethod();
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}
try {
    new ReflectionMethod('a', 'b', 'c');
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}

?>
