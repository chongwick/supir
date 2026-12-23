<?php
try {
    $obj = new ReflectionExtension();
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}

try {
    $obj = new ReflectionExtension('foo', 'bar');
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}

try {
    $obj = new ReflectionExtension([]);
} catch (Throwable $re) {
    echo "Ok - ", $re::class, ': ', $re->getMessage(), "\n";
}


?>
