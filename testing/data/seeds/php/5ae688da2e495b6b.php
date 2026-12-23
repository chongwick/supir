<?php

function &getData() {
    return $x;
}

$data = &getData() && isset($data['key']);
var_dump($data);

?>
