<?php
function test() {
    $array = [1, 2, 3];
    $values = [];
    var_dump(array_push($array, 4, ...$values));
    var_dump($array);
}
test();
?>
