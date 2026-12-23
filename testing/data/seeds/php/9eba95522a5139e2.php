<?php
set_error_handler(function ($errno, $message) {
    echo addcslashes($message, "\0"), "\n";
});

class Foo {
    private $bar;
}

function array_key(array $array) {
    return $array["\0Foo\0missing"];
}

function dynamic_array_key(array $array, string $key) {
    return $array[$key];
}

function property($value) {
    return $value->{"a\0b"};
}

function string_offset(string $string) {
    return $string["1\0x"] ?? null;
}

array_key((array) new Foo);
dynamic_array_key((array) new Foo, "\0Foo\0missing");
property(null);
string_offset("abc");
?>
