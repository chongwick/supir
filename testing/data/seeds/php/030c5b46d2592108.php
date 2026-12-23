<?php

try {
    var_dump(array_filter([], mode: 999));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "Done"
?>
