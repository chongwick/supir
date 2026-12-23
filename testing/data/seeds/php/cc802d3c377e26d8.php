<?php

// string input[, string delimiter[, string enclosure[, string escape]]]
var_dump(str_getcsv('"f", "o", ""', escape: ''));
print "-----\n";
var_dump(str_getcsv('foo||bar', '|', escape: ''));
print "-----\n";
var_dump(str_getcsv('foo|bar', '|', escape: ''));
print "-----\n";
var_dump(str_getcsv('|foo|-|bar|', '-', '|', escape: ''));
print "-----\n";
var_dump(str_getcsv('|f.|.|bar|.|-|-.|', '.', '|', '-'));
print "-----\n";
var_dump(str_getcsv('.foo..bar.', '.', '.', '.'));
print "-----\n";
var_dump(str_getcsv('.foo  . .  bar  .', ' ', '.', ''));
print "-----\n";
var_dump(str_getcsv('" "" "', ' ', escape: ''));
print "-----\n";
var_dump(str_getcsv('', escape: ''));
print "-----\n";

?>
