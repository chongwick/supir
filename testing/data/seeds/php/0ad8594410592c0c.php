<?php
$$A += $$B['a'] = &$$C;
unset($$A);
try {
    $$A -= $$B['a'] = &$$C;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
unset($$A);
try {
    $$A *= $$B['a'] = &$$C;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
unset($$A);
try {
    $$A /= $$B['a'] = &$$C;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
unset($$A);
try {
    $$A **= $$B['a'] = &$$C;
} catch (Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
