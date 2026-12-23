<?php
function foo() {
    static $a = UNDEFINED_CONST;
}
try {
    foo();
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
OK
