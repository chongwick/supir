<?php
$d = new DateTime('@100000000000');
var_dump($d->format('Y-m-d H:i:s U'));
try {
    var_dump($d->getTimestamp());
} catch (\DateRangeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($d->format('U'));

try {
    $d->setTimestamp(100000000000);
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($d->format('Y-m-d H:i:s U'));
try {
    var_dump($d->getTimestamp());
} catch (\DateRangeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

$i = new DateInterval('PT100000000000S');
var_dump($i->format('%s'));
?>
