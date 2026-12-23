<?php

var_dump(mb_detect_encoding("foobar.", "7bit"));
var_dump(mb_detect_encoding("foobar.", "7bit,ascii"));
var_dump(mb_detect_encoding("foobar.", "7bit,ascii,utf8"));
var_dump(mb_detect_encoding("foobar.", "html"));
var_dump(mb_detect_encoding("foobar.", "ascii,html"));

?>
