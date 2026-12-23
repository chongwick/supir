<?php

function test() {
    $array = ["foo", []];
    return implode(",", $array);
}

echo "Before\n";
var_dump(test());
echo "After\n";

?>
