<?php
date_default_timezone_set("Europe/London");

$d1 = new DateTimeImmutable("1978-12-22 09:15 CET");
$d2 = new DateTimeImmutable("2022-04-15 10:27:27 BST");

$d = $d1->diff($d2);
echo "Original object:\n";
var_dump($d);

echo "\n\nSerialised object:\n";
$s = serialize($d);
var_dump($s);

echo "\n\nUnserialised object:\n";
$e = unserialize($s);
var_dump($e);

echo "\n\nCalling __serialize manually:\n";
var_dump($d->__serialize());

echo "\n\nCalling __unserialize manually:\n";
$d = new DateInterval('P2Y4DT6H8M');
$d->__unserialize(
	[
		'y' => 43,
		'm' =>  3,
		'd' => 24,
		'h' =>  1,
		'i' => 12,
		's' => 27,
		'f' => 0.654321,
		'days' => 15820,
	]
);
var_dump($d);

echo "\n\nUsed serialised interval:\n";
$now = new DateTimeImmutable("2022-04-15 10:27:27 BST");
var_dump($now->add($e));
var_dump($now->sub($e));
?>
