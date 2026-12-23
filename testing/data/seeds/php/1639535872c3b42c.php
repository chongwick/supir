<?php
echo quoted_printable_encode("X" . str_repeat("\xc4\x85", 15)), "\n";
echo quoted_printable_encode("X" . str_repeat("\xe2\x82\xac", 10)), "\n";
echo quoted_printable_encode(str_repeat("\xfc", 40)), "\n";
?>
