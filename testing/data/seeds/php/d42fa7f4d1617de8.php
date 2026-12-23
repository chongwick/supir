<?php
$a = array(1, 2, 3, 'foo' => 'bar');
unset($a['foo']);

var_dump(json_encode($a));
echo "Done\n";
?>
