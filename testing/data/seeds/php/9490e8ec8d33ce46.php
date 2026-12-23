<?php
function foo() {
    for ($i = 0; $i < 2; $i++) {
        $field_array[] = [$i, 0];
    }
    var_dump($field_array);
}
foo();
?>
