<?php

try {
    $this->a = new stdClass;
} catch (Throwable $e) { echo $e::class, ': ', $e->getMessage(), "\n"; }

?>
