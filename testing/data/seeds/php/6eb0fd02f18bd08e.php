<?php

class C {
    function __destruct() {
        global $arr;
        echo __METHOD__, "\n";
        $arr->exchangeArray([]);
    }
}

$arr = new ArrayObject(new C);
$arr->exchangeArray([]);
var_dump($arr);

?>
