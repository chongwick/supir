<?php

$str = 'C:16:"SplObjectStorage":25:{x:i:-9223372036854775808;}';
try {
    var_dump(unserialize($str));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
