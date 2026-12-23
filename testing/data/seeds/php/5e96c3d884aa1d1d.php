<?php

function stdClass() {
    return new stdClass();
}

$array = range(1, 10);

array_map(stdClass(...), $array);

?>
