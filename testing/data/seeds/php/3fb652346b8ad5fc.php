<?php

/** outer */
#[Attr(/** inner */ 1)]
function f() {}

var_dump((new ReflectionFunction('f'))->getDocComment());

?>
