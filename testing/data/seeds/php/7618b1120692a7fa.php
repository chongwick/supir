<?php

class MyDatePeriod extends DatePeriod {
    public int $prop = 3;
}

$period = MyDatePeriod::createFromISO8601String("R4/2012-07-01T00:00:00Z/P7D");

var_dump($period);
var_dump(json_encode($period));
var_dump(serialize($period));
var_dump(get_object_vars($period));
var_dump(var_export($period));
var_dump((array) ($period));

?>
