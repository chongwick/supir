<?php

class Base {}
class Demo extends Base {}
$r = new ReflectionClass(Demo::class);
$r->getProperty("Base::foo\0bar");

?>
