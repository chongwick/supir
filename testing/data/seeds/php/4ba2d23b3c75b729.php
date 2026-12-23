<?php

var_dump(json_last_error());

try {
    var_dump(json_last_error(true));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
