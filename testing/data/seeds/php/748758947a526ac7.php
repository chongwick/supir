<?php
Class A {
    public static $var = 'hello';
}

$a = new A;
var_dump(get_object_vars($a));
?>
