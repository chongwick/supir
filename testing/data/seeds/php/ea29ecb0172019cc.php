<?php
function test_helper()
{
    $list = [];
    \in_array($list[0], $list, true) !== $list->matches();
}

test_helper();
?>
