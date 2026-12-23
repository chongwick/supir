<?php

$options = ['http' => ['method' => 'HEAD']];
$params = ['options' => &$options];

try {
    $context = stream_context_create(null, $params);
    var_dump(stream_context_get_options($context));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$context = stream_context_create();
try {
    var_dump(stream_context_set_params($context, $params));
    var_dump(stream_context_get_options($context));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$invalid = 'not an array';
try {
    stream_context_create(null, ['options' => &$invalid]);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
