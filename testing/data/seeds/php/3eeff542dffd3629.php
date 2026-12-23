<?php

var_dump(iterator_to_array([]));
var_dump(iterator_to_array([1]));
var_dump(iterator_to_array(['a' => 1, 'b' => 2, 5 => 3]));
var_dump(iterator_to_array([], false));
var_dump(iterator_to_array([1], false));
var_dump(iterator_to_array(['a' => 1, 'b' => 2, 5 => 3], false));

?>
