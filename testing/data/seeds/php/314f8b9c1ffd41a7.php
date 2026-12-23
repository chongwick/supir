<?php

class JsonSerializableObject implements \JsonSerializable
{
    public function jsonSerialize(): mixed
    {
        throw new \Exception('This error is expected');
    }
}

$obj = new JsonSerializableObject();
try {
    echo json_encode($obj);
} catch (\Throwable $e) {
    echo $e::class, ': ', $e->getMessage(), "\n";
}
?>
