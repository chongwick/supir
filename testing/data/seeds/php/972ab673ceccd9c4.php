<?php
function f($x) {
    if (null !== $x || [] !== $x) { return 1; }
    return 2;
}

function g($x) {
    if ($x === null) { return $x === [] ? 'eq' : 'ne'; }
    return 'other';
}

var_dump(f(null));
var_dump(g(null));
?>
