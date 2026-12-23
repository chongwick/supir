<?php
function test() {
    for ($i = 0; $i < 100; $i++) {
        +$a = +$a .= $a + $a .= +$x;
        $x = &$a + $x++;
    }
}
try {
    test();
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
