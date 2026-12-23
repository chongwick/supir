<?php
var_dump(
    parse_url('//php.net/path?query=1:2'),
    parse_url('//php.net/path.php?query=a:b'),
    parse_url('//username@php.net/path?query=1:2')
);

?>
