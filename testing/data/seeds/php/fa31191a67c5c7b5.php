<?php

class Demo {}
new ReflectionMethod(Demo::class, "foo\0bar");

?>
