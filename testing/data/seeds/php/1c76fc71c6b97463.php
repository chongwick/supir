<?php
    print mb_internal_encoding()."\n";
    var_dump(htmlentities("\xbc\xbd\xbe", ENT_QUOTES, ''));
?>
