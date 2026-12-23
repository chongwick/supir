<?php

function _crash($eValeur) {
    switch ($eValeur["a"]) {
        default:
            switch($eValeur["a"]) {
                default:
                    return 2;
            }
    }
}

var_dump(_crash(["a" => "b"]));
?>
