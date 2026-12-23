<?php
$a = [];
for ($i = 0; $i < 30000; $i++) {
    $a = ['k' => $a];
}
try {
    array_replace_recursive($a, $a);
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
