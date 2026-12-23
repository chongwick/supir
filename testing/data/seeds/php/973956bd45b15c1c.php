<?php
try {
    range(0, pow(2.0, 100000000));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
