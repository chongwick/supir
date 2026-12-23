<?php
function ret_undef($k) {
    return $undefined;
}
for ($i = 0; $i < 10; $i++) {
    $output = ret_undef($i);
}
var_dump($output);
?>
