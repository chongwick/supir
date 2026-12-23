<?php
declare(strict_types=1);

echo "*** Trying Ord With Integer" . PHP_EOL;
try {
    var_dump(ord(1));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "*** Trying Array Map With Invalid Callback" . PHP_EOL;
try {
    array_map([null, "bar"], []);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "*** Trying Strlen With Float" . PHP_EOL;
try {
    var_dump(strlen(1.5));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
