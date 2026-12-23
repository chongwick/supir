<?php
function json_encode_invalid_utf8($str) {
    var_dump(json_encode($str));
    var_dump(json_encode($str, JSON_INVALID_UTF8_IGNORE));
    var_dump(json_encode($str, JSON_INVALID_UTF8_SUBSTITUTE));
    var_dump(json_encode($str, JSON_UNESCAPED_UNICODE));
    var_dump(bin2hex(json_encode($str, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE)));
}
json_encode_invalid_utf8("\x61\xb0\x62");
json_encode_invalid_utf8("\x61\xf0\x80\x80\x41");
echo "Done\n";
?>
