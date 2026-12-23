<?php
$cases = [
    'C2 80, smallest two-byte' => "\xC2\x80",
    'DF BF, largest two-byte' => "\xDF\xBF",
    'C0 AF, overlong' => "\xC0\xAF",
    'C1 BF, overlong' => "\xC1\xBF",
    '80, lone continuation byte' => "\x80",
    'C2 at the end' => "a\xC2",
    'C2 then ASCII' => "\xC2a",
    'C2 then lead byte' => "\xC2\xC3\xA9",
    'E0 A0 80, smallest three-byte' => "\xE0\xA0\x80",
    'E0 9F BF, overlong' => "\xE0\x9F\xBF",
    'ED 9F BF, before surrogates' => "\xED\x9F\xBF",
    'ED A0 80, surrogate' => "\xED\xA0\x80",
    'ED BF BF, surrogate' => "\xED\xBF\xBF",
    'ED A0 at the end' => "a\xED\xA0",
    'EE 80 80, after surrogates' => "\xEE\x80\x80",
    'EF BF BF, largest three-byte' => "\xEF\xBF\xBF",
    'E2 82 at the end' => "a\xE2\x82",
    'E2 82 then ASCII' => "\xE2\x82A",
    'E2 then ASCII' => "\xE2ab",
    'E2 80 A8, U+2028' => "\xE2\x80\xA8",
    'F0 90 80 80, smallest four-byte' => "\xF0\x90\x80\x80",
    'F4 8F BF BF, largest four-byte' => "\xF4\x8F\xBF\xBF",
    'F0 8F BF BF, overlong' => "\xF0\x8F\xBF\xBF",
    'F4 90 80 80, above U+10FFFF' => "\xF4\x90\x80\x80",
    'F5 80 80 80' => "\xF5\x80\x80\x80",
    'F0 9F 98 at the end' => "a\xF0\x9F\x98",
    'F0 9F 98 then ASCII' => "\xF0\x9F\x98a",
    'F0 9F 98 then lead byte' => "\xF0\x9F\x98\xF0\x9F\x98\x80",
    'four-byte between ASCII' => "x\xF0\x9F\x98\x80y",
    'two-byte after ASCII and at the end' => "abc\xD0\xB6",
    'quote after two-byte' => "\xD0\xB6\"\xD0\xB6/",
    'three-byte between ASCII' => "x\xE6\xBC\xA2y",
];
foreach ($cases as $name => $str) {
    echo "$name:\n";
    var_dump(json_encode($str));
    var_dump(json_encode($str, JSON_INVALID_UTF8_IGNORE));
    var_dump(json_encode($str, JSON_INVALID_UTF8_SUBSTITUTE));
    var_dump(bin2hex(json_encode($str, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE)));
}
echo "U+2028 with JSON_UNESCAPED_LINE_TERMINATORS:\n";
var_dump(bin2hex(json_encode("a\xE2\x80\xA8b", JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_LINE_TERMINATORS)));
echo "JSON_PARTIAL_OUTPUT_ON_ERROR:\n";
var_dump(json_encode(["ok\xD0\xB6", "bad\xC0\xAF", "\xE2\x82"], JSON_PARTIAL_OUTPUT_ON_ERROR));
var_dump(json_last_error_msg());
?>
