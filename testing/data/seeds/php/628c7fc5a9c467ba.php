<?php
    mb_regex_encoding("UTF-8");
    $pattern = '\w+((?<punct>？)|(?<punct>！))';
    mb_ereg($pattern, '中？', $m);
    var_dump($m);
    mb_ereg($pattern, '中！', $m);
    var_dump($m);
?>
