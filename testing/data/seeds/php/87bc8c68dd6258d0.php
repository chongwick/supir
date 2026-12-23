<?php
$i = 1;
$x1 = "okey";
myFunction(${"x$i"});

function myFunction($x) {
    var_dump($x);
}

?>
