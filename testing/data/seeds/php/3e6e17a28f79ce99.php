<?php
/*
 * mb_ereg 'successfully' matching incorrectly:
 * Bug now seems to be fixed - error message is now generated when an 'empty'
 * pattern is supplied to mb_ereg. Similar error message to ereg().
 */

$input = '';
echo "Without \$regs arg:\n";
try {
    var_dump( mb_ereg($input, 'hello, world') );
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

echo "With \$regs arg:\n";
try {
    var_dump(mb_ereg($input, 'hello, world', $mb_regs));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

var_dump($mb_regs);
?>
