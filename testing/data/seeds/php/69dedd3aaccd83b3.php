<?php

$array = new SplFixedArray(5);

$obj = new stdClass;
$obj->prop = 'value';

$array[0] = 'foo';
$array[2] = 42;
$array[3] = $obj;
$array[4] = range(1, 5);

$array->foo = "bar";

$ser = serialize($array);
echo "$ser\n";
$unser = unserialize($ser);

printf("count: %d\n", count($unser));
printf("getSize(): %d\n", $unser->getSize());

var_dump($unser[0], $unser[1], $unser[2], $unser[3], $unser[4]);

$unser[4] = 'quux';
var_dump($unser[4]);
var_dump($unser->foo);

// __unserialize is a no-op on a non-empty SplFixedArray
$array = new SplFixedArray(1);
$array->__unserialize([
    [1],
    [
        "foo" => "bar",
    ],
]);
var_dump($array);

var_dump($s = serialize(new SplFixedArray));
var_dump(unserialize($s));

?>
