<?php
function test() {
    static $N = UNDEFINED;
    throw new Exception;
}
try {
    test();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
