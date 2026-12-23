<?php

$x = function&(){};
$y = $x->__invoke();
var_dump($y);

?>
