<?php
try {
    assert(false, "I require this to succeed");
} catch (Throwable $ex) {
    echo $ex::class, ': ', $ex->getMessage(), "\n";
}
?>
