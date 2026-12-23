<?php
$s = "[service-Aufgaben S&W-Team][#19415] VM''s aufsetzen mit unterschiedlichen";
$p = 'Subject: ';
var_dump(
    $p . mb_encode_mimeheader($s, 'UTF-8', 'Q', "\015\012", strlen($p)),
    mb_encode_mimeheader($p . $s, 'UTF-8', 'Q', "\015\012", 0)
);
?>
