<?php

class Demo {}
new ReflectionProperty(Demo::class, "foo\0bar");

?>
