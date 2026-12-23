<?php

try {
    request_parse_body(options: [
        'max_input_vars' => [],
    ]);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
