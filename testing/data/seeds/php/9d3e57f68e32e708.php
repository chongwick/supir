<?php
try {
    var_dump(range(0, PHP_INT_MAX));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
