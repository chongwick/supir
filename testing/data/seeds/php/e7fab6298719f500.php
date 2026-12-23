<?php

try {
    try {
        throw new Exception("Test");
    } catch (Exception $e) {
        throw $e;
    } finally {
        throw $e;
    }
} catch (Throwable $e2) {
    echo $e2::class, ': ', $e2->getMessage(), "\n";
}

?>
