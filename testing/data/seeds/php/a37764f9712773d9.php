<?php
try {
    unserialize('O:13:"Time\Duration"::{}');
} catch (Throwable $e) {
    echo $e::class, ": ", $e->getMessage(), "\n";
}
?>
