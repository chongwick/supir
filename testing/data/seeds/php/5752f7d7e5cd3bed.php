<?php
/* Two elements per nesting level: the sibling must not be visited once the
 * stack limit error has been thrown, so only one Error is thrown. */
$a = [];
for ($i = 0; $i < 30000; $i++) {
    $a = [$a, []];
}

try {
    count($a, COUNT_RECURSIVE);
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
    var_dump($e->getPrevious());
}
?>
