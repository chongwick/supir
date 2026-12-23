<?php
class Box {
    public int $value = 0;
}

function assignBounded(&$reference, $value) {
    if ($value > 5 && $value < 7) {
        $result = ($reference = $value);
        if (is_int($result)) {
            return $result;
        }
    }
}

function assignEqual(&$reference, $value) {
    if ($value == 6) {
        $result = ($reference = $value);
        if (is_int($result)) {
            return $result;
        }
    }
}

function assignGlobal($value) {
    if ($value > 5 && $value < 7) {
        $result = ($GLOBALS['reference'] = $value);
        if (is_int($result)) {
            return $result;
        }
    }
}

$box = new Box();
echo 'float: ', assignBounded($box->value, 5.5), ', stored: ', $box->value, "\n";
echo 'numeric string: ', assignBounded($box->value, '5.5'), ', stored: ', $box->value, "\n";
echo 'boolean: ', assignEqual($box->value, true), ', stored: ', $box->value, "\n";
echo 'integer: ', assignBounded($box->value, 6), ', stored: ', $box->value, "\n";

$GLOBALS['reference'] = &$box->value;
echo 'global float: ', assignGlobal(5.5), ', stored: ', $box->value, "\n";
echo 'global integer: ', assignGlobal(6), ', stored: ', $box->value, "\n";
?>
