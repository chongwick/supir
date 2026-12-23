<?php

$encoding = "UTF-8\x00AAAAAAAAAAAAAAAA";
$alias = "binary\x00AAAAAAAAAAAAAAAA";
$var = 'foo';

function test($c) {
    try {
        $c();
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
}

ini_set('mbstring.detect_order', $encoding);
ini_set('mbstring.detect_order', $alias);
ini_set('mbstring.http_output', $encoding);
ini_set('mbstring.http_output', $alias);

test(fn () => mb_convert_encoding('foo', $encoding, $encoding));
test(fn () => mb_convert_encoding('foo', $alias, $alias));
test(fn () => mb_detect_encoding('foo', $encoding));
test(fn () => mb_detect_encoding('foo', $alias));
test(fn () => mb_convert_variables($encoding, $alias, $var));
test(fn () => mb_detect_order($encoding));
test(fn () => mb_detect_order($alias));

?>
