<?php
$context = stream_context_create([
    'socket' => ['bindto' => '0'],
    'ssl' => ['verify_peer' => false]
]);
var_dump(file_get_contents('https://httpbin.org/get', false, $context) !== false);
?>
