<?php
function foo() {
    $args = func_get_args();
    $args[] = "bar";
}
foo();
echo "done\n";
?>
