<?php

foreach ([1.23456, 1] as $number) {
    foreach ([9876543210, -9876543210] as $decimals) {
        try {
            number_format($number, $decimals);
        } catch (Throwable $exception) {
            echo $exception::class, ': ', $exception->getMessage(), "\n";
        }
    }
}

?>
