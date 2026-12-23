<?php
function test() {
    for(;;) {
        $a = $a-- + 0 / $a;
    }
}
try {
    @test();
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
