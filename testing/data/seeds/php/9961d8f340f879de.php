<?php

// precision is configured to 8 above, but its compiled-in default is 14.
$all = ini_get_all(null, true);

var_dump($all["precision"]["global_value"]);
var_dump($all["precision"]["local_value"]);
var_dump($all["precision"]["builtin_default_value"]);

// A runtime change must not affect builtin_default_value.
ini_set("precision", "3");

$all = ini_get_all(null, true);

var_dump($all["precision"]["global_value"]);
var_dump($all["precision"]["local_value"]);
var_dump($all["precision"]["builtin_default_value"]);

echo "Done\n";
?>
