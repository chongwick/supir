<?php

/* example#5: various examples */
$n =  43951789;
$u = -43951789;

// notice the double %%, this prints a literal '%' character
var_dump(sprintf("%%u = '%u'", $n)); // unsigned integer representation of a positive integer
var_dump(sprintf("%%u = '%u'", $u)); // unsigned integer representation of a negative integer

?>
