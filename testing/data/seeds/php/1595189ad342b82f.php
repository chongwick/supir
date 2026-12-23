<?php
/* only glue */
try {
    var_dump(implode("glue"));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

/* NULL as pieces */
try {
    var_dump(implode("glue", NULL));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

/* integer as glue */
try {
    var_dump(implode(12, "pieces"));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
