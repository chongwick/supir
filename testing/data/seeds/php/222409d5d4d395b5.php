<?php
function test() {
    $anyArrayOne = ['foo' => 'bar', 'bar' => 'baz'];
    $anyArrayTwo = ['foo' => null];

    print_r(array_diff_key($anyArrayOne, $anyArrayTwo));
}
test();
?>
