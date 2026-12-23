<?php

class Test {
    public int $prop;
}

function test(?Test $test) {
    var_dump($test?->prop);
}

?>
