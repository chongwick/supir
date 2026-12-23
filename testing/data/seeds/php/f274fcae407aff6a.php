<?php
class C {
    function __destruct() {
        echo "Destructor called\n";
    }
}

$arr = ["1", new C, "2"];
array_splice($arr, 1, 2);
var_dump($arr);
?>
