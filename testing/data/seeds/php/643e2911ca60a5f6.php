<?php

$inputs = [
    '""',
    '"string"',
    '1234',
    '123.45',
    '-123',
    'null',
    'true',
    'false',
    '{}',
    '[]',
    '-',
    '',
];

foreach ($inputs as $input) {
    var_dump($input, json_decode($input), json_validate($input));
}

?>
