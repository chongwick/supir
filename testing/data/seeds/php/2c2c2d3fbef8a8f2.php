<?php
try {
    var_dump(mb_encode_mimeheader("abc", "UTF7-IMAP", "Q"));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

echo "Done\n";
?>
