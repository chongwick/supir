<?php
class MyDateTime extends DateTime {}

$current = "2014-03-02 16:24:08";
$i = date_create_immutable( $current );

$m = MyDateTime::createFromImmutable( $i );
var_dump( $m );

$m->modify('+ 1 hour');

var_dump( $i->format('Y-m-d H:i:s') === $current );

try {
    MyDateTime::createFromImmutable( date_create( $current ) );
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
