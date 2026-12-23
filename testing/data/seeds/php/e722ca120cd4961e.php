<?php

try {
    spl_autoload_register('spl_autoload_call');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
