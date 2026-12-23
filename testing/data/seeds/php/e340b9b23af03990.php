<?php

var_dump(json_decode('"'));
var_dump(json_last_error(), json_last_error_msg());

var_dump(json_decode('"123'));
var_dump(json_last_error(), json_last_error_msg());

var_dump(json_decode('{"123": "'));
var_dump(json_last_error(), json_last_error_msg());

var_dump(json_decode('"' . chr(0)));
var_dump(json_last_error(), json_last_error_msg());

?>
