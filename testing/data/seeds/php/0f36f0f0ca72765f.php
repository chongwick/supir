<?php

$traversable = new RecursiveArrayIterator( [] );

$obj = new RecursiveIteratorIterator( $traversable );
$obj->__construct( $traversable );

$obj = new RecursiveTreeIterator( $traversable );
$obj->__construct( $traversable );

?>
