<?php
function test() {
    for(;;) {
        $a--;
        $a &= $a / $a;
        $a--;
    }
}
try {
    @test();
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
