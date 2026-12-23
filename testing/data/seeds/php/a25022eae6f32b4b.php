<?php
preg_match('~[^\p{Han}\p{Z}]~u', '     ', $matches);
var_dump($matches);
?>
