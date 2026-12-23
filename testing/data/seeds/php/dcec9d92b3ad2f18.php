<?php
$cls = new SplTempFileObject();
class SplFileInfoChild extends SplFileInfo {}
class BadSplFileInfo {}

var_dump($cls->getPathInfo('SplFileInfoChild'));

try {
	$cls->getPathInfo('BadSplFileInfo');
} catch (\TypeError $e) {
	echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
?>
