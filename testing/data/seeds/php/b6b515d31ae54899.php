<?php
$values = array_fill(0, 200000, "abc");
mb_convert_variables("UTF-8", "UTF-8", $values);

echo "not reached\n";
?>
