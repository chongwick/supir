<?php

$password = "the password for testing 12345!";

$algos = [
    PASSWORD_ARGON2I,
    'argon2i',
    2,
    PASSWORD_ARGON2ID,
    'argon2id',
    3,
];
foreach ($algos as $algo) {
  $hash = password_hash($password, $algo);
  var_dump(password_verify($password, $hash));
  var_dump(password_get_info($hash)['algo']);
}

echo "OK!";
?>
