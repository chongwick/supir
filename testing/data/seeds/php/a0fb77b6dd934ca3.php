<?php
try {
    new RecursiveTreeIterator();
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
