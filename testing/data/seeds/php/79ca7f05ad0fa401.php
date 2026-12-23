<?php
/* Two elements per nesting level: the sibling must not be visited once the
 * stack limit error has been thrown, so only one Error is thrown. */
$names = [];
for ($i = 0; $i < 30000; $i++) {
    $names = [$names, []];
}

try {
    compact($names);
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
    var_dump($e->getPrevious());
}

try {
    compact($names, $names);
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
    var_dump($e->getPrevious());
}
?>
