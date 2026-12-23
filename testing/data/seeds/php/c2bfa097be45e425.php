<?php
try {
    $it = new DirectoryIterator("");
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
?>
