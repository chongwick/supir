<?php
$x = 42;
try {
    $$x /= 0;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
