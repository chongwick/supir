<?php

$ctx = stream_context_create();
try {
    stream_context_set_option($ctx, [], "x");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    stream_context_set_option($ctx, [], null, "x");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    stream_context_set_option($ctx, "x");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    stream_context_set_option($ctx, "x", "y");
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
