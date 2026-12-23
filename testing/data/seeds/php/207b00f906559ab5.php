<?php
date_default_timezone_set('GMT');
$start = microtime(true);
try {
    $a = mktime(1, 1, 1, 1, 1, 11111111111);
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
