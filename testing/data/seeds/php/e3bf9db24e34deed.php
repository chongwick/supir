<?php
try {
    var_dump(sprintf("%'", "foo"));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
