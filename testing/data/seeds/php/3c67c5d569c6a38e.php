<?php
function foo() {
    $x = false;
    $x[] = &$y;
}
foo();
?>
DONE
