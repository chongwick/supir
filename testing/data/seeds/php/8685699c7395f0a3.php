<?php
error_reporting(E_ALL & ~E_DEPRECATED);

$pattern = '(?<name>a)';
mb_ereg_search_init('a', $pattern);
mb_ereg_search_pos();
mb_eregi($pattern, 'a');

var_dump(mb_ereg_search_getregs());
?>
