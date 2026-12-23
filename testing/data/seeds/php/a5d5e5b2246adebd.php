<?php

function error_handle($level, $message, $file = '', $line = 0){
    try {
        array_multisort($a, SORT_ASC); // Trigger multisort abort
    } catch (Throwable $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
}
set_error_handler('error_handle');

$inputs = [
    new stdClass,
    new stdClass,
    new stdClass,
];

var_dump(array_multisort($inputs, SORT_NUMERIC));
var_dump($inputs);
?>
