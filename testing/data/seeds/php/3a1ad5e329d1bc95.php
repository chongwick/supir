<?php
// Named argument case and does not do CTE as expected
print_r(array_keys(array: [1 => 1], strict: true, filter_value: 0));
// Will not use named arguments and do CTE as expected
print_r(array_keys(array: [1 => 1], filter_value: 0, strict: true));
?>
