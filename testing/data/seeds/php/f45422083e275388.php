<?php

$a = [];
for ($i = 0; $i < 10; $i++) {
    /* Check that call_user_func() doesn't reset vm_interrupt without checking for OOMs */
    $a[] = getenv('call_user_func')('str_repeat', 'a', 10*1024*1024);
}

?>
