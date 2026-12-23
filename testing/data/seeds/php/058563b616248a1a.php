<?php

try {
    parse_str("a=1\0&b=2", $result);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
