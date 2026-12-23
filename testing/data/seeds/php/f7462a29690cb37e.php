<?php
class MyStringable {
    public function __toString(): string {
        return 'foo';
    }
}

class MyStringableThrow {
    public function __toString(): string {
        throw new Error('no');
    }
}

setlocale(LC_ALL, 0, "0");
setlocale(LC_ALL, "0", 0);
setlocale(LC_ALL, null);
setlocale(LC_ALL, new MyStringable);

try {
    setlocale(LC_ALL, new MyStringableThrow);
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
