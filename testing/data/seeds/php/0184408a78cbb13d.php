<?php

try {
    var_dump(array(function() { } => 1));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
