<?php
function test($unknown) {
    $array = [$unknown, ...[42]];
    var_dump($array[0], $array[1]);

    $array = [10, $unknown, ...[42, 43]];
    var_dump($array[0], $array[1], $array[2], $array[3]);

    $array = [100 => $unknown, ...[42]];
    var_dump($array[0] ?? 'missing', $array[100], $array[101]);

    $array = [$unknown, 'key' => 0, ...[42, 'key' => 43], 44];
    var_dump($array[0], $array[1], $array[2], $array['key']);
}
test(7);
?>
