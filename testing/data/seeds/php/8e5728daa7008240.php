<?php

try {
    new \ReflectionConstant('C');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
