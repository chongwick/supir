<?php
try {
    new RecursiveTreeIterator(new ArrayIterator(array()));
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
