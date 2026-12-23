<?php
set_error_handler(function($no, $str) { echo "H:$str\n"; return true; });
function f1() { $a = []; $q = $a; $q[null] = 99; return $a === $q; }
function f2() { $a = []; $a[null] = 'v'; return $a; }
function f3() { $s = false; $s[null] = 'v'; return $s; }
function f4() { $s = false; $s[0] = 'v'; return $s; }
function f5() { $s = false; $s[] = 'v'; return $s; }
var_dump(f1());
var_dump(f2());
var_dump(f3());
var_dump(f4());
var_dump(f5());
