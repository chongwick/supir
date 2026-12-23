<?php
    mb_regex_encoding("UTF-8");
    mb_ereg('(?<wsp>\s*)(?<word>\w+)', '  中国', $m);
    var_dump($m);
    mb_ereg('(?<wsp>\s*)(?<word>\w+)', '国', $m);
    var_dump($m);
    mb_ereg('(\s*)(?<word>\w+)', '  中国', $m);
    var_dump($m);
?>
