<?php

class MyDatePeriod extends DatePeriod {}

var_dump(MyDatePeriod::createFromISO8601String("R4/2012-07-01T00:00:00Z/P7D"));

try {
    MyDatePeriod::createFromISO8601String("R4/2012-07-01T00:/P7D");
} catch (DateMalformedPeriodStringException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    MyDatePeriod::createFromISO8601String("R4/2012-07-01T00:00:00Z");
} catch (DateMalformedPeriodStringException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
