<?php
echo "Checking default language:\n";
var_dump(mb_language());

echo "Checking default language after ini_set:\n";
ini_set('mbstring.language', 'uni');
var_dump(mb_language());

echo "Changing language to English should be successful:\n";
var_dump(mb_language('English'));

echo "Confirm language was changed:\n";
var_dump(mb_language());

echo "Try changing to a non-existent language:\n";
try {
    var_dump(mb_language('Pig Latin'));
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}
var_dump(mb_language());
?>
