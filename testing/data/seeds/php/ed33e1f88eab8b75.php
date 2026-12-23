<?php
function f($value, $recurse, $param = '') {
    if (is_array($value)) {
        if ($recurse) {
            foreach ($value as $k => $v) {
                $value[$k] = f($v, $recurse, $param);
            }
        }
        foreach ($value as $k => $v) {
            if ($undef) {
                $value[$k] = f($v, $recurse, $param);
            }
        }
    }
    return $value;
}
var_dump(f([[]], true));
?>
