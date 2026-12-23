<?php

var_dump( mb_detect_order());

ini_set('mbstring.detect_order', 'UTF-8, ISO-8859-1, ASCII');

var_dump( mb_detect_order());

ini_set('mbstring.detect_order', 'UTF-8');

var_dump( mb_detect_order());

ini_set('mbstring.detect_order', NULL);

var_dump( mb_detect_order());

ini_set('mbstring.detect_order', '');

var_dump( mb_detect_order());

?>
