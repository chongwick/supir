<?php
function foo($key, $value, array $attributes) {
    return is_array($value)
        ? [$key, array_merge($value, $attributes)]
        : [$value, $attributes];
}
?>
OK
