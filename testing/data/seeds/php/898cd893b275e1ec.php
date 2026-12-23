<?php

$interval = new DateInterval("P1Y1DT1H1M");

var_dump($interval);

try {
    $interval->__unserialize(
        [
            "date_string" => "wrong",
        ]
    );
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

var_dump($interval);

?>
