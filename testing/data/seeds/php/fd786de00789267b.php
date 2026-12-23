<?php

try {
    try {
        try {
            try {
                throw new Exception();
            } catch (Throwable $e) {
                echo $e::class, ': "', $e->getMessage(), '"', "\n";
                throw $e;
            }
        } catch (Throwable $e) {
            echo $e::class, ': "', $e->getMessage(), '"', "\n";
            throw $e;
        }
    } catch (Throwable $e) {
        echo $e::class, ': "', $e->getMessage(), '"', "\n";
        throw $e;
    }
} catch (Throwable $e) {
    echo $e::class, ': "', $e->getMessage(), '"', "\n";
    throw $e;
}

?>
