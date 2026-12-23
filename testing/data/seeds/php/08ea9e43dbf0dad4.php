<?php

var_dump(preg_replace("//u", "", "a" . str_repeat("\u{1f612}", 10)));
var_dump(preg_replace_callback(
    "//u", function() { return ""; }, "a" . str_repeat("\u{1f612}", 10)));

?>
