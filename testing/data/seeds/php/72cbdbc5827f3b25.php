<?php

$start = new DateTime("2022-07-14 00:00:00", new DateTimeZone("UTC"));
$interval = new DateInterval('P1D');
$end = new DateTime("2022-07-16 00:00:00", new DateTimeZone("UTC"));
$period = new DatePeriod($start, $interval, $end);

try {
    $period->__unserialize(
        [
            "current" => new DateTime("2024-08-27 00:00:00"),
            "start" => new DateTime("2024-08-28 00:00:00"),
            "end" => new DateTime("2024-08-29 00:00:00"),
            "interval" => new DateInterval('P2D'),
            "recurrences" => 2,
            "include_start_date" => "wrong type",
            "include_end_date" => true,
        ]
    );
} catch (\Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

var_dump($period);

?>
