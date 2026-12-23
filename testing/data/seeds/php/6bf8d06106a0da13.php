<?php
class EmptyObj {}
$o = new EmptyObj();

var_dump(http_build_query($o));
?>
