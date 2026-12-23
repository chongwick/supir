<?php
var_dump(bin2hex(mb_ereg_replace('(\d+)', '\k<num', '123')));
var_dump(bin2hex(mb_ereg_replace('(\d+)', "\\k'num", '123')));
var_dump(bin2hex(mb_ereg_replace('(x)(y)', 'a\k<n', 'xy')));
var_dump(bin2hex(mb_ereg_replace('(\d+)', "a\\k\xF0", '123')));
var_dump(bin2hex(mb_ereg_replace('(\d+)', "\\\\k\xE2\x82", '123')));
?>
