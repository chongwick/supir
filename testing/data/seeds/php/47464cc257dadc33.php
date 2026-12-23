<?php

var_dump(unpack("s<value", "\x02\x01"));
var_dump(unpack("s>value", "\x01\x02"));

var_dump(unpack("s<2name", "\x02\x01\x04\x03"));
var_dump(unpack("s<*name", "\x02\x01\x04\x03"));

var_dump(unpack("v1<value", "\x02\x01"));
var_dump(unpack("n2>name", "\x01\x02\x03\x04"));
var_dump(unpack("C1>name", "\x01"));

?>
