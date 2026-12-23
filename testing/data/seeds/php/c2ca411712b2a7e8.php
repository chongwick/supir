<?php

try {
    var_dump(strpos('foo', 'bar'));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
