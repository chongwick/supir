<?php

try {
    var_dump(json_decode('[]', false, 0x100000000));
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
