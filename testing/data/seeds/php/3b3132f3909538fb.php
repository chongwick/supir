<?php
ob_start("compact");
try {
    ob_end_clean();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
