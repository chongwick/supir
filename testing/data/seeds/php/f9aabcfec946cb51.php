<?php
try {
    var_dump(round(1.5, mode: 1234));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
