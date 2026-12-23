<?php

try {
    mb_send_mail("foo\0bar", "x", "y");
} catch (ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    mb_send_mail("x", "foo\0bar", "y");
} catch (ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    mb_send_mail("x", "y", "foo\0bar");
} catch (ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    mb_send_mail("x", "y", "z", "foo\0bar");
} catch (ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
try {
    mb_send_mail("x", "y", "z", "q", "foo\0bar");
} catch (ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

?>
