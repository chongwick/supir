<?php

class C {
    public function __destruct() {
        var_dump($GLOBALS['b']);
        $GLOBALS['b'] = 43;
    }
}

$b = new C;
$array = ['b' => 42];
extract($array, EXTR_REFS);
var_dump($b);

?>
