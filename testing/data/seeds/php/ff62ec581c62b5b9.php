<?php
const UNDEF = 1;
class Foo {
    const UNDEF = 2;
}
var_dump(class_exists("Test"));
var_dump(Test::X);
var_dump(Test::Y);
?>
