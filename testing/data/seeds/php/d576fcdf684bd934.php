<?php
function test(int $length): void {
    $input = str_repeat('a', $length);
    str_repeat($input, 1);
    $overwrite = str_repeat('b', $length);
    var_dump($input, $overwrite);
}
test(16);
?>
