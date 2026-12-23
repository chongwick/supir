<?php

trait X {
    public const Up = 1;
}

enum Direction {
    use X;

    case Up;
    case Down;
}

?>
