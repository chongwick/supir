<?php

try {
    new DatePeriod();
} catch (TypeError $exception) {
    echo $exception::class, ': ', $exception->getMessage(), "\n";
}
?>
