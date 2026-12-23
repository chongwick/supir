<?php
class A {
    function __destruct() {
        $i=0;
        if (isset($GLOBALS[$i])) y;
    }
}
new A;
?>
DONE
