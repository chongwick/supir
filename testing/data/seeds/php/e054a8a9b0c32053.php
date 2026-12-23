<?php
/*
 * This is a problem that occurs not only in Apple silicon, but also in the Arm
 * processor environment in general, which uses clang as the compiler.
 */
print_r(range(-0.03, 0.03, 0.01));
?>
