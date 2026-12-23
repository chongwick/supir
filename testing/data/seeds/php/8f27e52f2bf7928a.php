<?php
try {
    new ReflectionZendExtension('zend_opcache');
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
