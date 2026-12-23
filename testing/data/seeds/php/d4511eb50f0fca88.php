<?php
function test() {
	$a['x'][1] = true;
	for ($i = 0; $i < 3; $i++) {
		var_dump($a['x'][0]);
	}
}
test();
?>
DONE
