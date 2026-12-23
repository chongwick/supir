<?php
class MyDateTime extends DateTime {
    public function __construct() { }
}
class MyDateTimeZone extends DateTimeZone {
    public function __construct() { }
}

$o = new MyDateTime;
try {
    var_dump($o->format("d"));
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
$x = clone $o;

try {
    var_dump($x->format("d"));
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

clone $o;

try {
    var_dump(timezone_location_get(clone new MyDateTimezone));
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
