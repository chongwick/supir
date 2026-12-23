<?php
$a = null;
for ($i = 0; $i < 3000; $i++) {
 $a = [$i => $a];
}
try {
    http_build_query($a, 'p');
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
