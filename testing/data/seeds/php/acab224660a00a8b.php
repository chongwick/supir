<?php
/*
 * Test that mb_strrpos offset is byte count for negative values (should be character count)
 */

$offsets = array(-25, -24, -13, -12);
// Japanese string in UTF-8
$string_mb = "日本語テキストです。01234５６７８９。";
$needle = "。";

foreach ($offsets as $i) {
    echo "\n-- Offset is $i --\n";
    echo "Multibyte String:\n";
    try {
        var_dump( mb_strrpos($string_mb, $needle, $i, 'UTF-8') );
    } catch (\ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }
    echo "ASCII String:\n";
    echo "mb_strrpos:\n";
    try {
        var_dump(mb_strrpos('This is na English ta', 'a', $i));
    } catch (\ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }
    echo "strrpos:\n";
    try {
        var_dump(strrpos('This is na English ta', 'a', $i));
    } catch (\ValueError $e) {
        echo $e::class, ': ', $e->getMessage(), PHP_EOL;
    }
}
?>
