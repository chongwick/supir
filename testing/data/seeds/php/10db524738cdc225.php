<?php

$s = new SplObjectStorage();

try {
    $s->unserialize('');
} catch(UnexpectedValueException $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
Done
