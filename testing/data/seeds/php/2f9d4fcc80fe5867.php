<?php

function buggy($a) {
    $id_country = $a;
    if ($id_country === false) {
        if (true) {
        }
    }
    var_dump($id_country);
}

buggy(42);
?>
