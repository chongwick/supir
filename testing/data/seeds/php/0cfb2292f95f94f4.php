<?php

function test(object $arg): iterable {
    return $arg;
}
test(new stdClass);

?>
