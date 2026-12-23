<?php
/*
 * Function is implemented in ext/pcre/php_pcre.c
 */
/*
 * Testing how preg_match_all reacts to being passed the wrong type of regex argument
 */
$regex_array = [
    'abcdef', //Regex without delimiter
    '/[a-zA-Z]', //Regex without closing delimiter
    '[a-zA-Z]/', //Regex without opening delimiter
    '/[a-zA-Z]/F',
    [
        '[a-z]', //Array of Regexes
        '[A-Z]',
        '[0-9]',
    ],
    '/[a-zA-Z]/', //Regex string
];
$subject = 'test';
foreach ($regex_array as $regex_value) {
    try {
        var_dump(preg_match_all($regex_value, $subject, $matches1));
    } catch (TypeError $e) {
        echo $e::class, ': ', $e->getMessage(), "\n";
    }
    var_dump($matches1);
}
$regex_value = new stdclass(); //Object
try {
    var_dump(preg_match_all($regex_value, $subject, $matches));
} catch (TypeError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
var_dump($matches);
?>
