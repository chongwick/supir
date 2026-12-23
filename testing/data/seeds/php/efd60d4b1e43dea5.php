<?php
ob_start();
output_add_rewrite_var('key', 'value');
?>
<a href="http://php.net/path">no port</a>
<a href="http://php.net:0/path">zero port</a>
<a href="http://php.net:8080/path">nonzero port</a>
<form action="http://php.net/path" method="post">no port</form>
<form action="http://php.net:0/path" method="post">zero port</form>
<form action="http://php.net:8080/path" method="post">nonzero port</form>
<?php
ob_end_flush();
?>
