<?php
class NullByteStringable {
    public function __toString(): string {
        return "C\0locale";
    }
}

try {
    var_dump(setlocale(LC_ALL, "C\0locale"));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    var_dump(setlocale(LC_ALL, ["locale\0name", "C"]));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    var_dump(@setlocale(LC_ALL, [str_repeat("x", 255), "C\0locale"]));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    var_dump(setlocale(LC_ALL, "zz_ZZ.nope", ["C\0locale"]));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    var_dump(setlocale(LC_ALL, "zz_ZZ.nope", new NullByteStringable()));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}

try {
    var_dump(setlocale(LC_ALL, [], new NullByteStringable()));
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
