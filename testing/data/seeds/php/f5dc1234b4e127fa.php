<?php

class Extract
{
    public function run(): void
    {
        $options = [
            'EXTR_OVERWRITE' => EXTR_OVERWRITE,
            'EXTR_SKIP' => EXTR_SKIP,
            'EXTR_PREFIX_SAME' => EXTR_PREFIX_SAME,
            'EXTR_PREFIX_ALL' => EXTR_PREFIX_ALL,
            'EXTR_PREFIX_INVALID' => EXTR_PREFIX_INVALID,
            'EXTR_IF_EXISTS' => EXTR_IF_EXISTS,
            'EXTR_PREFIX_IF_EXISTS' => EXTR_PREFIX_IF_EXISTS,
        ];

        foreach ($options as $name => $flags) {
            echo "{$name}\n";

            $this->handle($name, $flags);
            $this->handle("{$name}_REFS", $flags | EXTR_REFS);
            echo "\n";
        }
    }

    private function handle(string $name, int $flags): void
    {
        $array = ["this" => "value"];

        try {
            $result = extract($array, $flags, "x");
            echo "  extract() = {$result}\n";

            echo "  \$this = " . get_class($this) . "\n";
            echo "  \$v_this = " . (isset($x_this) ? $x_this : "NULL") . "\n";
        } catch (Throwable $e) {
            echo $e::class, ': ', $e->getMessage(), "\n";
        }
    }
}

(new Extract)->run();

?>
