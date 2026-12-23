<?php
function create() {
    $name = stdClass::class;
    return new $name;
}
var_dump(create());
?>
