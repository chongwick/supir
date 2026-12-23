<?php
echo "*** Testing filesize(): usage variations ***\n";

/* null, false, "", " " */
var_dump( filesize(false) );
var_dump( filesize('') );
var_dump( filesize(' ') );
var_dump( filesize('|') );
echo "*** Done ***\n";
?>
