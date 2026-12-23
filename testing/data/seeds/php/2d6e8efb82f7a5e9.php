<?php
var_dump(
    strip_tags('<foo<>bar>'),
    strip_tags('<foo<!>bar>'),
    strip_tags('<foo<?>bar>')
);
?>
