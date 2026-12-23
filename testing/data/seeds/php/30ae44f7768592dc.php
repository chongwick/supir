<?php

var_dump(iterator_count([]));
var_dump(iterator_count([1]));
var_dump(iterator_count(['a' => 1, 'b' => 2, 5 => 3]));

?>
