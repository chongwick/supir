<?php
/* With 112 leading bytes, the decoder fills all of its output buffer except the slot it
 * reserves for the error marker of an unterminated Base64 section */
$s = str_repeat('a', 112) . '&diZWW1Aq6I7I,evrcAURx9hlzXAZl9h,DUZ239Dh';
var_dump(mb_strlen($s, 'UTF7-IMAP'));
var_dump(bin2hex(substr(mb_convert_encoding($s, 'UTF-32BE', 'UTF7-IMAP'), -8)));
var_dump(mb_check_encoding($s, 'UTF7-IMAP'));
?>
