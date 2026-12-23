<?php
declare(strict_types=1);
try {
    setlocale(LC_ALL, 0, "0");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    setlocale(LC_ALL, "0", 0);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
