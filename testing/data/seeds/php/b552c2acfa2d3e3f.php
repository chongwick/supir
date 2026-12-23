<?php

class Time_Duration {
    public int $seconds;
    public int $nanoseconds;
    public bool $negative;
}

$d = new Time_Duration();
$d->seconds = 1;
$a = [$d, &$d->seconds];

$payload = serialize($a);

try {
    unserialize(str_replace('Time_Duration', 'Time\\Duration', $payload));
} catch (Throwable $e) {
    do {
        echo $e::class, ": ", $e->getMessage(), "\n";
    } while ($e = $e->getPrevious());
}

?>
