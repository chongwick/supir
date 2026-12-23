<?php

preg_match('/.(.)./n', 'abc', $m);
var_dump($m);

preg_match('/.(?P<test>.)./n', 'abc', $m);
var_dump($m);

?>
