<?php

try {
    mb_chr(1, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_convert_case('coudenys', MB_CASE_UPPER, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_convert_encoding('coudenys', 'UTF-8', 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_convert_kana('coudenys', 'KV', 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_decode_numericentity('coudenys', [], 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_ord('coudenys', 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strcut('coudenys', 0, 4, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strimwidth('coudenys', 0, 4, '', 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_stripos('coudenys', 'cou', 0, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_stristr('coudenys', 'cou', false, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strlen('coudenys', 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strpos('coudenys', 'cou', 0, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strrchr('coudenys', 'cou', false, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strrichr('coudenys', 'cou', false, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strripos('coudenys', 'cou', 0, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strrpos('coudenys', 'cou', 0, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strstr('coudenys', 'cou', false, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strtolower('coudenys', 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strtoupper('coudenys', 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_strwidth('coudenys', 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_substr('coudenys', 0, null, 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

try {
    mb_substr_count('coudenys', 'c', 'UTF-0');
} catch (\ValueError $e) {
    echo $e::class, ': ', $e->getMessage(), PHP_EOL;
}

?>
