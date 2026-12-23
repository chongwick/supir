<?php

var_dump(get_include_path());
var_dump(ini_restore("include_path"));

var_dump(set_include_path("var"));
var_dump(get_include_path());

var_dump(ini_restore("include_path"));
var_dump(get_include_path());

var_dump(set_include_path(".:/path/to/dir"));
var_dump(get_include_path());

var_dump(ini_restore("include_path"));
var_dump(get_include_path());

var_dump(set_include_path(""));
var_dump(get_include_path());

var_dump(ini_restore("include_path"));
var_dump(get_include_path());

var_dump(ini_restore("include_path"));
var_dump(get_include_path());

echo "Done\n";
?>
