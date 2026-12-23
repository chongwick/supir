<?php
try {
    range(pow(2.0, 100000000), pow(2.0, 100000000) + 1);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
