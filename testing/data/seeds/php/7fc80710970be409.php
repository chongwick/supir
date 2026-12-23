<?php
/*
 * Test basic functionality of mb_internal_encoding
 */

echo "*** Testing mb_internal_encoding() : basic functionality ***\n";

var_dump(ini_get('default_charset'));
var_dump(ini_get('input_encoding'));
var_dump(ini_get('output_encoding'));
var_dump(ini_get('internal_encoding'));
var_dump(ini_get('mbstring.http_input'));
var_dump(ini_get('mbstring.http_output'));
var_dump(ini_get('mbstring.internal_encoding'));

var_dump(mb_internal_encoding());   //default internal encoding
var_dump(mb_internal_encoding('UTF-8'));    //change internal encoding to UTF-8
var_dump(mb_internal_encoding());    //check internal encoding is now set to UTF-8

echo "Done";
?>
