<?php

var_dump(unserialize('s:+1:"x";'));
var_dump(unserialize('s:-1:"x";'));
var_dump(unserialize('a:+0:{}'));
var_dump(unserialize('a:-0:{}'));
var_dump(unserialize('O:+8:"stdClass":0:{}'));
var_dump(unserialize('O:-8:"stdClass":0:{}'));
var_dump(unserialize('C:+11:"ArrayObject":0:{}'));
var_dump(unserialize('C:-11:"ArrayObject":0:{}'));
var_dump(unserialize('a:1:{i:0;r:+1;}'));
var_dump(unserialize('a:1:{i:0;r:-1;}'));
var_dump(unserialize('a:1:{i:0;R:+1;}'));
var_dump(unserialize('a:1:{i:0;R:-1;}'));

?>
