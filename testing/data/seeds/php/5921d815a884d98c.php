<?php
$locales = PHP_OS_FAMILY === 'Windows'
    ? ['.936', 'Chinese_China.936']
    : ['zh_CN.GBK', 'zh_CN.gbk'];
foreach ($locales as $locale) {
    if (setlocale(LC_CTYPE, $locale)) {
        break;
    }
}

$cmdMetacharacters = ['|', '`', '\\', '^', '{', '}', '~', '%', '!', '"', "'"];
foreach ($cmdMetacharacters as $meta) {
    if (PHP_OS_FAMILY !== 'Windows' && ($meta === '%' || $meta === '!')) {
        echo bin2hex($meta), ": not shell syntax\n";
        continue;
    }
    $input = "\x81" . $meta;
    echo bin2hex($meta), ': ', escapeshellcmd($input) === $input ? 'RAW' : 'safe', "\n";
}

/* Some libc implementations accept the shell's quote delimiter as a trail byte. */
$delimiter = PHP_OS_FAMILY === 'Windows' ? '"' : "'";
$input = "\x81" . $delimiter;
echo 'arg delimiter: ', str_contains(escapeshellarg($input), $input) ? 'RAW' : 'safe', "\n";
foreach (['%', '!', '\\'] as $meta) {
    if (PHP_OS_FAMILY !== 'Windows') {
        echo 'arg ', bin2hex($meta), ": not shell syntax\n";
        continue;
    }
    $input = "\x81" . $meta;
    echo 'arg ', bin2hex($meta), ': ', str_contains(escapeshellarg($input), $input) ? 'RAW' : 'safe', "\n";
}
echo 'paired command delimiter: ', bin2hex(escapeshellcmd($delimiter . "\x81" . $delimiter)), "\n";

$legitimate = "\x81A\x81B\x81a\x81b";
echo 'legitimate: ', bin2hex(escapeshellcmd($legitimate)), "\n";
?>
