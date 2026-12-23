<?php

$start = new DateTime("2022-07-14 00:00:00", new DateTimeZone("UTC"));
$interval = new DateInterval('P1D');
$end = new DateTime("2022-07-16 00:00:00", new DateTimeZone("UTC"));
$period = new DatePeriod($start, $interval, $end);

$period->__unserialize(
    [
        "start" => new DateTime("2022-07-14 12:00:00", new DateTimeZone("UTC")),
        "end" => new DateTime("2022-07-16 12:00:00", new DateTimeZone("UTC")),
        "current" => null,
        "interval" => new DateInterval('P2D'),
        "recurrences" => 2,
        "include_start_date" => false,
        "include_end_date" => true,
    ]
);

var_dump($period);

?>
