<?php

function nullable(?int $x)
{
    $x = $x - 1;
    return $x;
}

function undef()
{
    $x = $x - 1;
    return $x;
}

function twice(?int $x)
{
    $x = $x - 1;
    $x = $x - 1;
    return $x;
}

var_dump(nullable(null));
var_dump(nullable(5));
var_dump(undef());
var_dump(twice(null));

?>
