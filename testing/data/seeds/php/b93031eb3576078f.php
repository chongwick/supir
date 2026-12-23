<?php
function identical(array $a, array $b) {
    $r = $a === $b;
    echo "not reached\n";
    return $r;
}

function not_identical(array $a, array $b) {
    $r = $a !== $b;
    echo "not reached\n";
    return $r;
}

$x = [&$x];

try {
    identical($x, [[]]);
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), " on line ", $e->getLine(), "\n";
}

try {
    not_identical($x, [[]]);
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), " on line ", $e->getLine(), "\n";
}
?>
