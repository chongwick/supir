<?php

class Demo {}
new ReflectionParameter([Demo::class, "foo\0bar"], 0);

?>
