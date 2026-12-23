<?php
class Foo {
    function func() {
    }
}
class Bar extends Foo {
    function func() {
    }
}
$m = ReflectionMethod::createFromMethodName("Bar::func");
echo $m;
?>
