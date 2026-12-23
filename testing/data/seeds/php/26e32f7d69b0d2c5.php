<?php

class Demo {}

var_dump(is_a(Demo::class, Demo::class, true));
var_dump(is_a(Demo::class, Demo::class, false));

?>
