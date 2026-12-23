<?php

use Random\Engine\Mt19937;

try {
    new Mt19937(1234, 2);
} catch (ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
