<?php

readonly class C {}

try {
    $readonly = unserialize('O:1:"C":1:{s:1:"x";b:1;}');
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}

?>
