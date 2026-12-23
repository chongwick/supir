<?php
echo "*** Testing pathinfo() : usage variation ***\n";

$testfile = "/usr/include/arpa/inet.h";

var_dump(pathinfo("./"));
var_dump(pathinfo("/."));
var_dump(pathinfo(".cvsignore"));
var_dump(pathinfo($testfile, PATHINFO_BASENAME));
var_dump(pathinfo($testfile, PATHINFO_FILENAME));
var_dump(pathinfo($testfile, PATHINFO_EXTENSION));
var_dump(pathinfo($testfile, PATHINFO_DIRNAME));

try {
	pathinfo($testfile, PATHINFO_EXTENSION|PATHINFO_FILENAME|PATHINFO_DIRNAME);
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
	pathinfo($testfile, PATHINFO_EXTENSION|PATHINFO_FILENAME);
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
	pathinfo($testfile, PATHINFO_EXTENSION|PATHINFO_DIRNAME);
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
	pathinfo($testfile, PATHINFO_FILENAME|PATHINFO_BASENAME);
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
	pathinfo($testfile, PATHINFO_DIRNAME|PATHINFO_EXTENSION);
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
	pathinfo($testfile, PATHINFO_DIRNAME|PATHINFO_BASENAME);
} catch (Throwable $e) {
	echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
