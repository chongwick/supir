<?php

$s = new SplObjectStorage();

var_dump($s->valid());
try {
    var_dump($s->current());
} catch (RuntimeException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
