<?php
$path = getenv("INC_PATH");
set_include_path($path);
set_include_path("inc_path_b");
echo "argument: ";
var_dump($path);

set_include_path(getenv("INC_PATH"));
$old = get_include_path();
set_include_path("inc_path_b");
echo "old include_path: ";
var_dump($old);
echo "new include_path: ";
var_dump(get_include_path());
?>
