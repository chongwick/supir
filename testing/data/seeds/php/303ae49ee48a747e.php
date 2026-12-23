<?php
try {
    openlog("foo\0bar", LOG_NDELAY, LOG_USER);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
