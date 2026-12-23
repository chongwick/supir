<?php
$cls = new SplTempFileObject();

try {
	$cls->ftruncate(-1);
} catch (\ValueError $e) {
	echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
?>
