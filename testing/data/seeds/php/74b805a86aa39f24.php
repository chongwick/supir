<?php
function test() {
    $a = $y = null;
    for(;;$a-- + $a % $a = $y + $a) {
        var_dump($a);
    }
}
try {
    test();
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
