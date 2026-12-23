<?php
class Box {
    public float $real = 0.0;
}

function assignGlobalFloat() {
    return ($GLOBALS['real'] = 9007199254740993) & 1;
}

$box = new Box();
$GLOBALS['real'] = &$box->real;
var_dump(assignGlobalFloat());
?>
