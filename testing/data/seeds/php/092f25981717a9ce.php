<?php

$testcases = [
    'non-base64 character after +' => 'A + B',
    'non-base64 character after -' => 'A - B',
    'base64 character before +' => 'A 1+ B',
    'base64 character before -' => 'A 1- B',
    'base64 character after +' => 'A +1 B',
    'base64 character after -' => 'A -1 B',
    'base64 character before and after +' => 'A 1+1 B',
    'base64 character before and after -' => 'A 1-1 B',
    'string ends with +' => 'A +',
    'string ends with -' => 'A -',
    '+ and -' => 'A +- B',
    '- and +' => 'A -+ B',
    'valid direct encoding character =' => 'A = B',
    'invalid direct encoding character ~' => 'A ~ B',
    'invalid direct encoding character \\' => 'A \\ B',
    'invalid direct encoding character ESC' => "A \x1b B",
    'valid direct encoding character = after +' => 'A += B',
    'invalid direct encoding character ~ after +' => 'A +~ B',
    'invalid direct encoding character \\ after +' => 'A +\\ B',
    'invalid direct encoding character ESC after +' => "A +\x1b B",
    'valid base64 character between + and -' => 'A +ZeVnLIqe- B', // 日本語 in UTF-16BE
    'invalid base64 character between + and -' => 'A +ZeVnLIq- B', // 日本語 in UTF-16BE without the last character
    'valid base64 character between + and non-base64 character' => 'A +ZeVnLIqe B',
    'invalid base64 character between + and non-base64 character' => 'A +ZeVnLIq B',
    'valid base64 character between + and base64 character' => 'A +ZeVnLIqe1 B',
    'invalid base64 character between + and base64 character' => 'A +ZeVnLIq1 B',
    'valid base64 character between + and end of string' => 'A +ZeVnLIqe',
    'invalid base64 character between + and end of string' => 'A +ZeVnLIq',
    'valid base64 character consisting only of + between + and -' => 'A +++++++++- B',
    'invalid base64 character consisting only of + between + and -' => 'A +++++++++- B',
    'valid base64 character consisting only of + between + and non-base64 character' => 'A +++++++++ B',
    'invalid base64 character consisting only of + between + and non-base64 character' => 'A +++++++++ B',
    'valid base64 character consisting only of + between + and base64 character' => 'A +++++++++1 B',
    'invalid base64 character consisting only of + between + and base64 character' => 'A +++++++++1 B',
    'valid base64 character consisting only of + between + and end of string' => 'A +++++++++',
    'invalid base64 character consisting only of + between + and end of string' => 'A +++++++++',
    'valid base64 character using surrogate pair between + and -' => 'A +2GfePQ- B', // 𩸽 in UTF-16BE
    'first 16 bits of base64 character using surrogate pair between + and -' => 'A +2Gc- B', // first 16 bits of 𩸽 in UTF-16BE
    'valid base64 character using surrogate pair between + and non-base64 character' => 'A +2GfePQ B',
    'first 16 bits of base64 character using surrogate pair between + and non-base64 character' => 'A +2Gc B',
    'valid base64 character using surrogate pair between + and base64 character' => 'A +2GfePQ1 B',
    'first 16 bits of base64 character using surrogate pair between + and base64 character' => 'A +2Gc1 B',
    'valid base64 character using surrogate pair between + and end of string' => 'A +2GfePQ',
    'first 16 bits of base64 character using surrogate pair between + and end of string' => 'A +2Gc',
    'invalid base64 character using surrogate pair in reverse order between + and -' => 'A +3j3YZw- B', // 𩸽 in reverse order in UTF-16BE
    'last 16 bits of base64 character using surrogate pair in reverse order between + and -' => 'A +3j0- B', // last 16 bits of 𩸽 in UTF-16BE
    'invalid base64 character using surrogate pair in reverse order between + and non-base64 character' => 'A +3j3YZw B',
    'last 16 bits of base64 character using surrogate pair in reverse order between + and non-base64 character' => 'A +3j0 B',
    'invalid base64 character using surrogate pair in reverse order between + and base64 character' => 'A +3j3YZw1 B',
    'last 16 bits of base64 character using surrogate pair in reverse order between + and base64 character' => 'A +3j01 B',
    'invalid base64 character using surrogate pair in reverse order between + and end of string' => 'A +3j3YZw',
    'last 16 bits of base64 character using surrogate pair in reverse order between + and end of string' => 'A +3j0'
];

foreach ($testcases as $title => $case) {
    echo $title . PHP_EOL;
    var_dump(mb_detect_encoding($case, 'UTF-8, UTF-7', true));
    var_dump(mb_detect_encoding($case, 'UTF-8, UTF-7', false));
    var_dump(mb_detect_encoding($case, 'UTF-7', true));
    var_dump(mb_detect_encoding($case, 'UTF-7', false));
    var_dump(mb_check_encoding($case, 'UTF-7'));
    var_dump(addcslashes(mb_convert_encoding($case, 'UTF-8', 'UTF-7'), "\0..\37\177"));
    var_dump(mb_get_info('illegal_chars'));
    echo PHP_EOL;
}
?>
