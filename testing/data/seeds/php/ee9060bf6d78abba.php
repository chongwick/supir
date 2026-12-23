<?php
$str = "hello world";

$test_cases = [
    ["single element"],
    [&$str, 1],
    [1, &$str],
    [1 => 1, 0 => 0, 3 => 3, 2 => 2],
    [100 => []],
    [new stdClass, false],
    [true, new stdClass],
];

foreach ($test_cases as $test_case) {
    // Output the checked values
    echo "--- Testing: ", json_encode($test_case), " ---\n";
    echo "First: ", json_encode(array_first($test_case)), "\n";
    echo "Last: ", json_encode(array_last($test_case)), "\n";

    // Sanity check consistency with array_key_first()/array_key_last()
    if (array_first($test_case) !== $test_case[array_key_first($test_case)]) {
        throw new Error("Key first and value first inconsistency");
    }
    if (array_last($test_case) !== $test_case[array_key_last($test_case)]) {
        throw new Error("Key last and value last inconsistency");
    }
}
?>
