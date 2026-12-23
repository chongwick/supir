<?php

function foo() {}

$ctx = stream_context_create();
var_dump(stream_context_set_params($ctx, ["notification" => "foo"]));

try {
    var_dump(stream_context_set_params($ctx, ["notification" => "fn_not_exist"]));
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
