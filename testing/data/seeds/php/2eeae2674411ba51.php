<?php

function &test(): int {
    $x = 0;
    try {
        return $x;
    } finally {
        try {
            return $x;
        } finally {
            $x = "";
        }
    }
}

test();

?>
