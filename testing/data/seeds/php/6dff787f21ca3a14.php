<?php

function test() {
    $i = 1;
    try {
        array_map('extract', [['i' => new stdClass]]);
    } catch (\Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    $i += 1;
    var_dump($i);
}
test();

?>
