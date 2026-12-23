<?php
$array = ["foo" => 1, "bar" => 2, "baz" => 3];
reset($array);
while ($cur = current($array)) {
    var_dump($cur);
    next($array);
}

unset($array["baz"]);
$array[] = 4;
var_dump(current($array));
?>
