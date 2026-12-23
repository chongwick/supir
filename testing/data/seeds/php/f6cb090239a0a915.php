<?php
$tests = [
    ["abc\n", 3, "\n", true],
    ["ab cd\n", 5, "\n", true],
    ["abcd\n", 3, "\n", true],
    ["abc\nabc\n", 3, "\n", true],
    ["abc-", 3, "-", true],
    ["abc\r\n", 3, "\r\n", true],
    ["\r\n", 1, "\r\n", true],
    ["ab cd\r\n", 5, "\r\n", false],
];

foreach ($tests as [$text, $width, $break, $cut]) {
    echo json_encode(wordwrap($text, $width, $break, $cut)), "\n";
}
?>
