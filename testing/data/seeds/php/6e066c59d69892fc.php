<?php

try {
    request_parse_body(options: [
        'upload_max_filesize' => '1GB',
    ]);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
