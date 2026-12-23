<?php
ob_start("str_rot13", 1);
try {
    echo "foo\n";
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
ob_end_flush();
?>
