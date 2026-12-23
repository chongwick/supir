<?php
try {
	unpack('h2147483647', str_repeat('X', 2**31 + 10));
} catch (\ValueError $e) {
	echo $e->getMessage() . PHP_EOL;
}

try {
	unpack('H2147483647', str_repeat('X', 2**31 + 10));
} catch (\ValueError $e) {
	echo $e->getMessage();
}
?>
