<?php

$r = preg_match_all("/(.*)\\C/u", "à", $m);
var_dump($r, $m);

?>
