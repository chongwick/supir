<?php


echo "*** Testing get_include_path()\n";

var_dump(get_include_path());

if (ini_get("include_path") == get_include_path()) {
    echo "PASSED\n";
} else {
    echo "FAILED\n";
}

?>
