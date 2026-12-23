<?php
echo "*** Testing mb_substitute_character() : basic functionality ***\n";


// Initialise all required variables
var_dump( mb_substitute_character() );
var_dump( mb_substitute_character(66) );
var_dump( mb_substitute_character() );
var_dump( mb_substitute_character(1234) );
var_dump( mb_substitute_character() );
var_dump( mb_substitute_character('none') );
var_dump( mb_substitute_character() );
// Check string case insensitivity
var_dump( mb_substitute_character('LoNg') );
var_dump( mb_substitute_character() );
try {
    var_dump( mb_substitute_character("b") );
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
