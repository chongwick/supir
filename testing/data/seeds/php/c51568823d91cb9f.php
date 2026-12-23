<?php

$str = "foo";
try {
    Test::{$str . "bar"}();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
