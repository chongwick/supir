<?php
ini_set('unserialize_callback_func','Nonexistent');
try {
    unserialize('O:3:"FOO":0:{}');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
