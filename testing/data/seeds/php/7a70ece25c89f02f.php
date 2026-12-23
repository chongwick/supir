<?php

try {
    new SplFileObject('foo', array());
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
