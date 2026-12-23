<?php
$contents = <<<EOS
"cell1","cell2\\","cell3","cell4"
EOS;
print_r(str_getcsv($contents, ',', '"', ''));
?>
