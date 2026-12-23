<?php
class MyDateTimeImmutable extends DateTimeImmutable {}

$current = "2014-03-02 16:24:08";

$i = MyDateTimeImmutable::createFromMutable( date_create( $current ) );
var_dump( $i );

try {
    MyDateTimeImmutable::createFromMutable( date_create_immutable( $current ) );
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
