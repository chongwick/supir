<?php
try {
    stream_filter_register("", "stdClass");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    stream_filter_register("test", "Throwable");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

echo "Done\n";
?>
