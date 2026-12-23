<?php
try {
    var_dump(range(PHP_INT_MIN, 0));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
