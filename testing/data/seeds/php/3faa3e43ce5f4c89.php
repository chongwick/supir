<?php

$fiber = new Fiber(function (): void {
    Fiber::suspend();
});

$reflection = new ReflectionFiber($fiber);

try {
    $reflection->getTrace();
} catch (Throwable $error) {
    echo $error::class, ': ', $error->getMessage(), "\n";
}

try {
    $reflection->getExecutingFile();
} catch (Throwable $error) {
    echo $error::class, ': ', $error->getMessage(), "\n";
}

try {
    $reflection->getExecutingLine();
} catch (Throwable $error) {
    echo $error::class, ': ', $error->getMessage(), "\n";
}

$fiber->start();

var_dump($reflection->getExecutingFile());
var_dump($reflection->getExecutingLine());

$fiber->resume();

try {
    $reflection->getTrace();
} catch (Throwable $error) {
    echo $error::class, ': ', $error->getMessage(), "\n";
}

try {
    $reflection->getExecutingFile();
} catch (Throwable $error) {
    echo $error::class, ': ', $error->getMessage(), "\n";
}

try {
    $reflection->getExecutingLine();
} catch (Throwable $error) {
    echo $error::class, ': ', $error->getMessage(), "\n";
}

try {
    $reflection->getCallable();
} catch (Throwable $error) {
    echo $error::class, ': ', $error->getMessage(), "\n";
}

?>
