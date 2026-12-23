<?php
$a = [];
for ($i = 0; $i < 30000; $i++) {
    $a = [$a];
}
try {
    array_walk_recursive($a, function ($v) {});
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
