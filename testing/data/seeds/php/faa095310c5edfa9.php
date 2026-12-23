<?php
// The hard limit is lowered to 110% to keep the test cheap
$subject = str_repeat("a", 20 * 1024 * 1024);
json_encode($subject);
?>
