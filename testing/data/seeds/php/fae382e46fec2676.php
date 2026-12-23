<?php
$x = new DirectoryIterator('.');

try {
    $x->__construct('/tmp');
} catch (\Error $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
