<?php
preg_match('/(?P<MARK>[abc])(*MARK:value)/', "abc", $m);
echo "count: ", count($m), "\n";
echo "MARK: ", $m['MARK'], "\n";
echo "json: ", json_encode($m), "\n";
echo "keys: ", implode(',', array_keys($m)), "\n";
?>
