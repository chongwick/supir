<?php

var_dump(mb_internal_encoding());
var_dump(mb_strlen("\xc3\xb6"));

ini_set('mbstring.internal_encoding', 'utf-8');

var_dump(mb_internal_encoding());
var_dump(mb_strlen("\xc3\xb6"));

// mbstring.internal_encoding is set, this has no effect
ini_set('internal_encoding', 'iso-8859-2');

var_dump(mb_internal_encoding());
var_dump(mb_strlen("\xc3\xb6"));

// mbstring.internal_encoding is unset, pick up internal_encoding again
ini_set('mbstring.internal_encoding', '');

var_dump(mb_internal_encoding());
var_dump(mb_strlen("\xc3\xb6"));

mb_internal_encoding('utf-8');

var_dump(mb_internal_encoding());
var_dump(mb_strlen("\xc3\xb6"));

// mb_internal_encoding() is set, this has no effect
ini_set('internal_encoding', 'iso-8859-3');

var_dump(mb_internal_encoding());
var_dump(mb_strlen("\xc3\xb6"));

// mbstring.internal_encoding is unset, pick up internal_encoding again
ini_set('mbstring.internal_encoding', '');

var_dump(mb_internal_encoding());
var_dump(mb_strlen("\xc3\xb6"));

?>
