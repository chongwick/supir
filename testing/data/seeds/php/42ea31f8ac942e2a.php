<?php
function undef_negation() {
    echo "In undef_negation\n";
    $v = !$v;
    var_export($v);
    echo "\n";
}
function undef_bool_cast() {
    echo "In undef_bool_cast\n";
    $v = (bool)$v;
    var_export($v);
    echo "\n";
}
undef_negation();
undef_bool_cast();
?>
