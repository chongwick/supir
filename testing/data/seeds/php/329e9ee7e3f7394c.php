<?php
class MyDateTime extends DateTime {}

$current = "2014-03-02 16:24:08";

$i = MyDateTime::createFromInterface( date_create( $current ) );
var_dump( $i );

$i = MyDateTime::createFromInterface( date_create_immutable( $current ) );
var_dump( $i );

$current = "2019-12-16 15:06:46 CET";

$i = MyDateTime::createFromInterface( date_create( $current ) );
var_dump( $i );

$i = MyDateTime::createFromInterface( date_create_immutable( $current ) );
var_dump( $i );

$current = "2019-12-16 15:08:20 +0100";

$i = MyDateTime::createFromInterface( date_create( $current ) );
var_dump( $i );

$i = MyDateTime::createFromInterface( date_create_immutable( $current ) );
var_dump( $i );
?>
