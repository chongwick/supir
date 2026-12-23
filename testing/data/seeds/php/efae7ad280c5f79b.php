<?php
$s = 'a = "' . str_repeat('x', 2**31) . '"';
$r = parse_ini_string($s);
unset($s);
echo 'quoted: ';
var_dump(strlen($r['a']));
unset($r);

$s = 'a = ' . str_repeat('x', 2**31);
$r = parse_ini_string($s, false, INI_SCANNER_TYPED);
unset($s);
echo 'typed: ';
var_dump(strlen($r['a']));
unset($r);

function parseRuntimeIni(string $ini): array {
    return parse_ini_string($ini);
}

define('BIG', str_repeat('x', 2**30));
$r = parseRuntimeIni('a = BIG BIG');
echo 'expanded: ';
var_dump(strlen($r['a']));
?>
