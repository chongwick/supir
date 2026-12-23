<?php
echo "*** Testing realpath() : variation ***\n";

$paths = array('c:\\',
               'c:',
               'c' ,
               '\\' ,
               '/',
               'c:temp',
               'c:\\/',
               '/tmp/',
               '/tmp/\\',
               '\\tmp',
               '\\tmp\\');

foreach($paths as $path) {
      echo "\n--$path--\n";
      var_dump( realpath($path) );
};

?>
