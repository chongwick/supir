<?php
foreach (array(
    '-1',
    '-0x412',
    '0',
    '1',
    '1b',
    '1k',
    '1m',
    '1g',
    '1gb',
    '14.2mb',
    '14.2bm',
    'boat'
) as $input) {
    echo ini_parse_quantity( $input ) . PHP_EOL;
}
?>
