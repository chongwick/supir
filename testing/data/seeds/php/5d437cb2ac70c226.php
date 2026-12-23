<?php

function test(
    $p1 = new stdClass,
    $p2 = new SomeClass(new With, some: new Parameters)
) {}

echo new ReflectionParameter('test', 'p1'), "\n";
echo new ReflectionParameter('test', 'p2'), "\n";

?>
