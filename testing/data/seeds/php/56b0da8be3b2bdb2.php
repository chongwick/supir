<?php
var_dump(getservbyport( -1, "tcp" ));
var_dump(getservbyport( 80, "ppp" ));
var_dump(getservbyport( 2, 2));
var_dump(getservbyport( "80", "tcp"));
?>
