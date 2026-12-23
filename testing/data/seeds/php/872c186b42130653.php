<?php

try {
    $d = new Directory();
    var_dump($d);
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
