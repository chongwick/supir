<?php
date_default_timezone_set('UTC');
class _d extends DateTime {
    function __construct() {
    }
}
class _t extends DateTimeZone {
    function __construct() {
    }
}
class _p extends DatePeriod {
    function __construct() {
    }
}

$d = new DateTime;
var_dump($d->format("Y-m-d H:i:s"));

try {
    $d = new _d;
    var_dump($d->format("Y-m-d H:i:s"));
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    new DateTime("1am todax");
} catch (Exception $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$t = new DateTimeZone("UTC");
var_dump($t->getName());

try {
    $t = new _t;
    var_dump($t->getName());
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    new DateTimeZone("GottaFindThisOne");
} catch (DateInvalidTimeZoneException $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$p = new _p;
try {
    var_dump($p->getStartDate());
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    var_dump($p->getDateInterval());
} catch (Error $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

echo "DONE\n";
?>
