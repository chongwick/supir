<?php
$warning = null;
set_error_handler(function (int $errno, string $errstr) use (&$warning) {
    $warning = $errstr;
    return true;
});

$encoded100 = convert_uuencode(str_repeat('a', 100));
$invalid = [
    'empty string'                         => '',
    'length character only'                => '!',
    'truncated group'                      => '!80',
    'full line announced, no data'         => 'M',
    'maximum line announced, no data'      => '_',
    'full line announced, short data'      => 'M' . str_repeat('abcd', 5),
    'plain text'                           => 'not uuencoded',
    'multi-line, cut inside first line'    => substr($encoded100, 0, 30),
    'multi-line, cut inside second line'   => substr($encoded100, 0, 92),
    'multi-line, cut inside last line'     => substr($encoded100, 0, 132),
];
foreach ($invalid as $label => $input) {
    $warning = 'no warning';
    $result = convert_uudecode($input);
    echo $label, ": ", var_export($result, true), ", ", $warning, "\n";
}
?>
