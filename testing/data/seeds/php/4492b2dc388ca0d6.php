<?php
$patterns = [
    '/(*UTF)\C/',
    '/(*UTF8)a\C/',
    '/(*LIMIT_MATCH=100)(*UTF)a\C/',
    '/\C/u',
];
foreach ($patterns as $pattern) {
    var_dump(preg_match($pattern, "a\u{E4}"));
}

// GH-21134 reproducer using (*UTF) instead of /u
var_dump(preg_match_all("/(*UTF)(.*)\\C/", "\u{E0}", $m), $m);

// \C is still allowed outside UTF mode, and an escaped backslash is not \C
var_dump(preg_match('/a\C/', "a\u{E4}", $m), bin2hex($m[0]));
var_dump(preg_match('/(*UTF)\\\\C/', 'x\C'));
?>
