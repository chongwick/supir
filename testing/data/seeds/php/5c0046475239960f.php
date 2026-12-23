<?php
try {
    var_dump(pack("E2E2147483647H*", 0x0, 0x0, 0x0));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
