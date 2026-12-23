<?php
try {
    version_compare('1.2', '2.1', '??');
} catch (Throwable $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}
?>
