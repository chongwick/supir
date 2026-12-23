<?php
$longstring = str_pad('blah', PHP_MAXPATHLEN);
var_dump(fnmatch('blah', $longstring));
var_dump(fnmatch($longstring, 'blah'));
?>
