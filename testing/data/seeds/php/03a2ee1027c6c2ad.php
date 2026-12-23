<?php
try {
    password_hash('test', PASSWORD_ARGON2I, ['memory_cost' => 0]);
} catch (ValueError $exception) {
    echo $exception->getMessage() . "\n";
}

try {
    password_hash('test', PASSWORD_ARGON2I, ['time_cost' => 0]);
} catch (ValueError $exception) {
    echo $exception->getMessage() . "\n";
}

try {
    password_hash('test', PASSWORD_ARGON2I, ['threads' => 0]);
} catch (ValueError $exception) {
    echo $exception->getMessage() . "\n";
}

try {
    password_hash('test', PASSWORD_ARGON2ID, ['memory_cost' => 0]);
} catch (ValueError $exception) {
    echo $exception->getMessage() . "\n";
}

try {
    password_hash('test', PASSWORD_ARGON2ID, ['time_cost' => 0]);
} catch (ValueError $exception) {
    echo $exception->getMessage() . "\n";
}

try {
    password_hash('test', PASSWORD_ARGON2ID, ['threads' => 0]);
} catch (ValueError $exception) {
    echo $exception->getMessage() . "\n";
}
?>
