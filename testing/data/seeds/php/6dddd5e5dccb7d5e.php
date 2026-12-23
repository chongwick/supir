<?php

try {
    assert(false && function () {
        interface I extends A, B {}
    });
} catch (AssertionError $e) {
    echo $e->getMessage(), "\n";
}

?>
