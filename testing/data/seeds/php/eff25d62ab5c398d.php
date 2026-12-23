<?php

echo "*** Testing mb_substr_count() : error conditions ***\n";

$haystack = 'Hello, World!';
$needle = 'Hello';
$encoding = 'unknown-encoding';

echo "\n-- Testing mb_substr_count() function with an unknown encoding --\n";

try {
    var_dump(mb_substr_count($haystack, $needle, $encoding));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
