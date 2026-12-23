<?php
// non-strict mode
var_dump(mb_detect_encoding("A\x81", "SJIS", false));
// strict mode
var_dump(mb_detect_encoding("A\x81", "SJIS", true));
// non-strict mode
var_dump(mb_detect_encoding("\xc0\x00", "UTF-8", false));
// strict mode
var_dump(mb_detect_encoding("\xc0\x00", "UTF-8", true));

// Strict mode with multiple candidate encodings
// This input string is invalid in ALL the candidate encodings:
echo "== INVALID STRING - UTF-8 and SJIS ==\n";
var_dump(mb_detect_encoding("\xFF\xFF", ['SJIS', 'UTF-8'], true));
?>
