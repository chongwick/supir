<?php
$s = "ABC";
try {
    $s[] = "D";
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), ' in ', $e->getFile(), ' on line ', $e->getLine(), "\n";
}

$s[] = "D";
?>
