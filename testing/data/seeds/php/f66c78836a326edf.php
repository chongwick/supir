<?php

use Random\Engine\Secure;
use Random\Randomizer;

try {
    serialize(new Randomizer(new Secure()));
} catch (Exception $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
