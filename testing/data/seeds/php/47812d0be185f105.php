<?php
$host = "localhost\0.example.com";
try {
	var_dump(gethostbyname($host));
} catch(Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
var_dump(gethostbynamel($host));
} catch(Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
