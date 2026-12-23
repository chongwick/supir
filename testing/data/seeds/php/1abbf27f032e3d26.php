<?php

spl_autoload_register(function($class) {
    class X implements B {}
});

try {
    interface B extends A {
    }
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
