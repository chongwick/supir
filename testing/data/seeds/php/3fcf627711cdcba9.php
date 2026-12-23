<?php

function test() {
    try {
        ((string) 'extract')(['a' => 42]);
    } catch (\Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
}
test();

?>
