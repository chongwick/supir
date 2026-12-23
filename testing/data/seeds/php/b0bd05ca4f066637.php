<?php
try {
    substr_compare("aa", "a", -99999999, -1, 0);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
