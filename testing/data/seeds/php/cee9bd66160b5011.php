<?php
try {
    foreach (["test"] as $k => func()[]) {}
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
