<?php

class Demo {}

class Child extends Demo {}

var_dump(is_subclass_of(Child::class, Demo::class, true));
var_dump(is_subclass_of(Child::class, Demo::class, false));

?>
