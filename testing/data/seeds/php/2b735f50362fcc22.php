<?php
var_dump(class_exists(Foo::class));
var_dump(class_exists(Bar::class));
new Bar();
var_dump(class_parents('Bar'));
new Foo();
f3();
?>
