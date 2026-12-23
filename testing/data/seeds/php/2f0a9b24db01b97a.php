<?php

class MyDateTime extends DateTimeImmutable { }

$d = MyDateTime::createFromFormat('Y-m-d', '2011-01-01');

echo get_class($d);
?>
