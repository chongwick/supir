<?php
try {
    new SplTempFileObject('invalid');
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
