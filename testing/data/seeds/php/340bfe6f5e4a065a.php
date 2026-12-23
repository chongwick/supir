<?php
$options = ['post_max_size' => '128M'];
foreach ($options as $k => &$v) {}
try {
    request_parse_body($options);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
