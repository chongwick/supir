<?php
// A single batch expands from 128 to 384 bytes, requiring two buffer growths.
$input = str_repeat("\x80", 128);
// The tracked allocator leaves enough space for the first growth, but not the second.
$padding = str_repeat('a', 8 * 1024 * 1024 - memory_get_usage() - 384);
mb_substr_count($input, 'Z', 'CP1252');
echo "not reached\n";
?>
