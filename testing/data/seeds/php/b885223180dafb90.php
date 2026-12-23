<?php
function foo($s) {
    $s = "123";
    for($i = 0; $i < 5; $i++) {
    	$x = $s[-5] = "x";
    }
	var_dump($x);
}
foo("123");
?>
