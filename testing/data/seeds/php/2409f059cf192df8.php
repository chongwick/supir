<?php
class MyDateTimeImmutable extends DateTimeImmutable {}

$current = "2014-03-02 16:24:08";

$i = MyDateTimeImmutable::createFromInterface( date_create( $current ) );
var_dump( $i );

$i = MyDateTimeImmutable::createFromInterface( date_create_immutable( $current ) );
var_dump( $i );

$current = "2019-12-16 15:06:46 CET";

$i = MyDateTimeImmutable::createFromInterface( date_create( $current ) );
var_dump( $i );

$i = MyDateTimeImmutable::createFromInterface( date_create_immutable( $current ) );
var_dump( $i );

$current = "2019-12-16 15:08:20 +0100";

$i = MyDateTimeImmutable::createFromInterface( date_create( $current ) );
var_dump( $i );

$i = MyDateTimeImmutable::createFromInterface( date_create_immutable( $current ) );
var_dump( $i );
?>
