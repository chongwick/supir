<?php

// error_append_string is configured above, but it has no compiled-in default,
// so builtin_default_value must be null regardless of configuration or runtime changes.
$all = ini_get_all(null, true);

var_dump($all["error_append_string"]["global_value"]);
var_dump($all["error_append_string"]["local_value"]);
var_dump($all["error_append_string"]["builtin_default_value"]);

ini_set("error_append_string", "BAR");

$all = ini_get_all(null, true);

var_dump($all["error_append_string"]["global_value"]);
var_dump($all["error_append_string"]["local_value"]);
var_dump($all["error_append_string"]["builtin_default_value"]);

echo "Done\n";
?>
