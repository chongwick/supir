<?php
function test() {
    $closure = function() {return "string";};
    unset($x['b'][$closure()]['d']);
    $x = $arr;
    $arr = ['a' => $closure(), 'b' => [$closure() => []]];
    $x = $arr;
    unset($x['b'][$closure()]['d']);
    $x = $arr;
}

test();
?>
DONE
