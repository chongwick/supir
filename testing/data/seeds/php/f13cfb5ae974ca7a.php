<?php
$h = new SplMinHeap();
try {
    $h->top();
} catch (Exception $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
?>
