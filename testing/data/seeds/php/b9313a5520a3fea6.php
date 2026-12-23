<?php

$string_ascii = 'abc def';
// Japanese string in UTF-8
$string_mb = "日本語テキストです。01234５６７８９。";

echo "\n-- ASCII string --\n";
var_dump(mb_strrchr($string_ascii, '', false, 'ISO-8859-1'));
var_dump(mb_strrchr($string_ascii, ''));
var_dump(mb_strrchr($string_ascii, '', true));

echo "\n-- Multibyte string --\n";
var_dump(mb_strrchr($string_mb, ''));
var_dump(mb_strrchr($string_mb, '', false, 'utf-8'));
var_dump(mb_strrchr($string_mb, '', true));

?>
