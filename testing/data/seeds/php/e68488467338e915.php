<?php
$stamp = 1112427000;
print date('r', strtotime('now',$stamp)) ."\n";
print date('r', strtotime('tomorrow',$stamp)) ."\n";
print date('r', strtotime('+1 day',$stamp)) ."\n";
print date('r', strtotime('+2 day',$stamp)) ."\n";
?>
