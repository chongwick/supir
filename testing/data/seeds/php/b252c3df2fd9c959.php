<?php

var_dump(error_get_last());
try {
    var_dump(error_get_last(true));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump(error_get_last());

$a = $b;

var_dump(error_get_last());

echo "Done\n";
?>
