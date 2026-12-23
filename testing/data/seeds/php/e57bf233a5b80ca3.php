<?php

$str = "a\000z";

var_dump(addslashes($str));
var_dump(addcslashes($str, ""));
var_dump(addcslashes($str, "\000z"));
var_dump(addcslashes($str, "z"));

echo "Done\n";
?>
