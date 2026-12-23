<?php

#[\AllowDynamicProperties, \Foo]
class Test {
}

print_r((new ReflectionClass(Test::class))->getAttributes());

?>
