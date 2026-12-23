<?php

$stdClass = new stdClass();
$stdClass->a = "1";

$array = [
    ...[0, 1, 2, -1, 034, 0X4A],
    ...[0.0, 1.2, 1.2e3, 1.2e-3],
    ...['value1', "value2", '', " ", ""],
    ...[true, false, TRUE, FALSE],
    ...[null, NULL],
    ...[1 => 'one', 'zero' => 0, -2 => "value"],
    ...["one" => 1, 5 => "float", true => 1, "" => 'empty'],
    ...[1 => 'one', 2, "key" => 'value'],
    ...[new stdClass(), $stdClass, (object)['b' => 2]],
    ...[[], [1, 2, 3], [-1 => 1, -2 => 2]],
    ...[@$undefined_var]
];

echo "*** Dumping each key value pair. ***". PHP_EOL;
var_dump(array_find($array, function ($value, $key) {
    var_dump($key, $value);

    return false;
}));

echo "*** Dumping only first key value pair. ***". PHP_EOL;
var_dump(array_find($array, function ($value, $key) {
    var_dump($key, $value);

    return true;
}));

echo "*** Returning each value. ***". PHP_EOL;
foreach (array_keys($array) as $key) {
    var_dump(array_find($array, function ($value, $arrayKey) use ($key) {
        return $arrayKey === $key;
    }));
}
?>
