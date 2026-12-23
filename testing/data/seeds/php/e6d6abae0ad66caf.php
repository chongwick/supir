<?php

var_dump(json_last_error_msg());

try {
    var_dump(json_last_error_msg(true));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
