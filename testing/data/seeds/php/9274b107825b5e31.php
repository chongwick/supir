<?php
set_error_handler(function($no, $str) { echo "H:$str\n"; return true; });
function f() { $r = [$x, $y]; return 1; }
function g() { $r = [1, $y]; return 1; }
f();
g();
