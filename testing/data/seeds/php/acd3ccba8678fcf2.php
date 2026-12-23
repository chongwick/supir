<?php

$data = [
    'hello' => 'world',
    'foo' => 'bar',
];

var_dump(http_build_query(
    $data,
    encoding_type: PHP_QUERY_RFC3986
));
?>
