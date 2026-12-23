<?php
function foo() {
    $obj = new stdClass;
    $obj->$b = ~$b = $a = '##';
    $obj->$a++;
}
foo();
?>
DONE
