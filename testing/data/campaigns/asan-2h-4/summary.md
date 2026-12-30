# Campaign asan-2h-4

Stopped: duration reached. 23064 tests from 15396 candidates, 46119 executions in 6907 s (3.34 tests/s). A test is one program lifted to one language and run in every mode of that language.

Options: `{"targets": ["php", "js", "ruby"], "arms": {"pooled": 1.0, "native": 1.0}, "modes": {"php": ["interp", "jit"], "js": ["default", "lowmem", "smallstack"], "ruby": ["interp"]}, "jobs": 3, "timeout": 5.0, "duration": 6900.0, "max_tests": null, "seed": 5, "queue_share": 0.5, "own_share": 0.0, "queue_size": 500, "queue_nodes": 800, "slow_ms": 1000.0, "interval": 30.0, "disk_limit_mb": 2048, "min_free_mb": 1024, "memory_limit_mb": 0.0, "corpus": "testing/data/ir", "pool_size": 400}`

Binaries: `{"php": {"binary": "/opt/seqfuzz/bin/php-asan", "flags": []}, "js": {"binary": "/opt/seqfuzz/bin/qjs-asan", "flags": []}, "ruby": {"binary": "/opt/seqfuzz/bin/ruby-asan", "flags": []}}`

## Pooled against native

| target | arm | tests | findings | /1000 | unique signatures | /1000 | divergences | /1000 | unique divergences | /1000 | survivors /1000 | % from queue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| php | pooled | 3834 | 2 | 0.52 | 2 | 0.52 | 0 | 0.0 | 0 | 0.0 | 435.05 | 50.0 |
| php | native | 3855 | 8 | 2.08 | 6 | 1.56 | 2 | 0.52 | 2 | 0.52 | 352.79 | 49.83 |
| js | pooled | 3834 | 0 | 0.0 | 0 | 0.0 | 1 | 0.26 | 1 | 0.26 | 576.68 | 50.0 |
| js | native | 3857 | 0 | 0.0 | 0 | 0.0 | 0 | 0.0 | 0 | 0.0 | 421.05 | 48.3 |
| ruby | pooled | 3834 | 3 | 0.78 | 3 | 0.78 | 0 | 0.0 | 0 | 0.0 | 506.78 | 50.0 |
| ruby | native | 3850 | 7 | 1.82 | 7 | 1.82 | 0 | 0.0 | 0 | 0.0 | 292.99 | 49.53 |

Unique signatures per 1,000 tests fall as a campaign gets longer, so compare arms only at similar test counts.

- crashes found only by pooled: 3, of which 1 do not occur in the unmutated ancestor seeds
- crashes found only by native: 11, of which 1 do not occur in the unmutated ancestor seeds
- divergences found only by pooled: 1, of which 0 do not occur in the unmutated ancestor seeds
- divergences found only by native: 2, of which 1 do not occur in the unmutated ancestor seeds

## Pooled arm by number of origin languages

| target | origins | tests | survivors /1000 | findings | divergences |
| --- | --- | --- | --- | --- | --- |
| php | 1 | 725 | 655.17 | 0 | 0 |
| php | 2 | 1500 | 495.33 | 2 | 0 |
| php | 3 | 1057 | 329.23 | 0 | 0 |
| js | 1 | 725 | 838.62 | 0 | 0 |
| js | 2 | 1500 | 673.33 | 0 | 1 |
| js | 3 | 1057 | 460.74 | 0 | 0 |
| ruby | 1 | 725 | 735.17 | 0 | 0 |
| ruby | 2 | 1500 | 584.0 | 2 | 0 |
| ruby | 3 | 1057 | 415.33 | 1 | 0 |

## Run status by mode (% of syntax-valid tests)

| target | mode | runs | ok | error | timeout | crash | sanitizer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| php | interp | 7689 | 39.38 | 59.47 | 1.01 | 0.01 | 0.12 |
| php | jit | 7689 | 39.69 | 52.58 | 7.6 | 0.01 | 0.12 |
| js | default | 7683 | 49.92 | 49.46 | 0.62 | 0.0 | 0.0 |
| js | lowmem | 7683 | 49.86 | 49.64 | 0.49 | 0.0 | 0.0 |
| js | smallstack | 7683 | 49.93 | 49.46 | 0.61 | 0.0 | 0.0 |
| ruby | interp | 7684 | 39.97 | 59.31 | 0.6 | 0.05 | 0.08 |

Syntax-valid: php 100.0%, js 99.9%, ruby 100.0%.

## Findings

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| php | sanitizer | php:ubsan:spl_observer.c:member access within null pointer of type 'struct zend_class_iterator_funcs':spl_multiple_iterator_get_all\|zim_MultipleIterator_key\|ZEND_DO_FCALL_SPEC_RETVAL_USED_HANDLER | ubsan: spl_observer.c: member access within null pointer of type 'struct zend_class_iterator_funcs' in spl_multiple_iterator_get_all | 2 | 2 | yes | interp:2 | native:2 | php:2 | 21 | crashes/php/php-ubsan-spl_observer.c-member-access-within-null-pointer-of-type-struct-zend_c-86f6c63c87c0 |
| php | sanitizer | php:ubsan:array.c:negation of -ADDR cannot be represented in type 'long int'; cast to an unsigned type to negate this value to itself:zif_array_pad\|ZEND_DO_ICALL_SPEC_RETVAL_USED_HANDLER\|execute_ex | ubsan: array.c: negation of -9223372036854775808 cannot be represented in type 'long int'; cast to an unsigned type to negate this value to itself in zif_array_pad | 2 | 2 | yes | interp:2 | native:1 pooled:1 | php:1 php+ruby:1 | 637 | crashes/php/php-ubsan-array.c-negation-of--ADDR-cannot-be-represented-in-type-long-int-cast--0167ec723047 |
| php | sanitizer | php:ubsan:zend_object_handlers.c:member access within misaligned address ADDR for type 'const struct zend_object_handlers', which requires N byte alignment:zend_get_properties_for\|php_var_dump\|php_object_property_dump | ubsan: zend_object_handlers.c: member access within misaligned address 0x000300000003 for type 'const struct zend_object_handlers', which requires 8 byte alignment in zend_get_properties_for | 2 | 2 | yes | interp:2 | native:2 | php:2 | 1323 | crashes/php/php-ubsan-zend_object_handlers.c-member-access-within-misaligned-address-ADDR-fo-b32b7ddfc145 |
| ruby | sanitizer | ruby:asan:unknown-crash:vm_call0_body\|vm_call0_cc\|rb_funcallv_scope | AddressSanitizer: unknown-crash in vm_call0_body | 2 | 1 | no | interp:2 | native:1 pooled:1 | php+ruby:1 ruby:1 | 6486 | crashes/ruby/ruby-asan-unknown-crash-vm_call0_body-vm_call0_cc-rb_funcallv_scope-9fec4ea580f7 |
| ruby | sanitizer | ruby:asan:heap-use-after-free | AddressSanitizer: heap-use-after-free | 1 | 1 | no | interp:1 | native:1 | ruby:1 | 2169 | crashes/ruby/ruby-asan-heap-use-after-free-9d41de81d60f |
| ruby | sanitizer | ruby:asan:use-after-poison:heap_page_allocate\|heap_page_allocate_and_initialize\|gc_verify_compaction_references | AddressSanitizer: use-after-poison in heap_page_allocate | 1 | 1 | no | interp:1 | pooled:1 | js+php+ruby:1 | 4622 | crashes/ruby/ruby-asan-use-after-poison-heap_page_allocate-heap_page_allocate_and_initialize--f9bced5358df |
| php | assertion | php:assert:php-asan: php_reflection.c:N: zim_ReflectionEnumBackedCase_getBackingValue: Assertion `intern->ce->enum_backing_type != N' failed. | php-asan: /tmp/build/ext/reflection/php_reflection.c:7021: zim_ReflectionEnumBackedCase_getBackingValue: Assertion `intern->ce->enum_backing_type != 0' failed. | 1 | 1 | yes | interp:1 | native:1 | php:1 | 6610 | crashes/php/php-assert-php-asan-php_reflection.c-N-zim_ReflectionEnumBackedCase_getBackingVa-f4c917aedc23 |
| php | sanitizer | php:ubsan:spl_iterators.c:signed integer overflow: ADDR + ADDR cannot be represented in type 'long int':spl_limit_it_seek\|zim_LimitIterator_rewind\|zend_call_function | ubsan: spl_iterators.c: signed integer overflow: 9223372036854775807 + 9223372036854775807 cannot be represented in type 'long int' in spl_limit_it_seek | 1 | 1 | yes | interp:1 | native:1 | php:1 | 7456 | crashes/php/php-ubsan-spl_iterators.c-signed-integer-overflow-ADDR-ADDR-cannot-be-represente-d595b2b2f0f5 |
| ruby | sanitizer | ruby:asan:heap-use-after-free:find_entry\|rb_st_lookup\|hash_stlike_lookup | AddressSanitizer: heap-use-after-free in find_entry | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 9147 | crashes/ruby/ruby-asan-heap-use-after-free-find_entry-rb_st_lookup-hash_stlike_lookup-6ff2101e9d94 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:RB_BUILTIN_TYPE\|rbimpl_RB_TYPE_P_fastpath\|RB_TYPE_P | [BUG] Segmentation fault at 0x0000000000000020 in RB_BUILTIN_TYPE | 1 | 1 | yes | interp:1 | pooled:1 | js+ruby:1 | 10730 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-RB_BUILTIN_TYPE-rbimpl_RB_TYPE_P_fastpath-RB-52d7337538c5 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:rb_float_noflonum_value\|rb_float_value_inline\|flo_cmp | [BUG] Segmentation fault at 0x0000000000000034 in rb_float_noflonum_value | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 13788 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-rb_float_noflonum_value-rb_float_value_inlin-6766144b0235 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:RB_FL_TEST_RAW\|RB_FL_ANY_RAW\|rb_array_len | [BUG] Segmentation fault at 0x000000000000dead in RB_FL_TEST_RAW | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 14336 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-RB_FL_TEST_RAW-RB_FL_ANY_RAW-rb_array_len-ad9b46c2a2ea |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:get_bin\|find_table_entry_ind\|rb_st_lookup | [BUG] Segmentation fault at 0x0000000000000006 in get_bin | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 19494 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-get_bin-find_table_entry_ind-rb_st_lookup-a9a8cdeded71 |
| ruby | sanitizer | ruby:asan:heap-buffer-overflow | AddressSanitizer: heap-buffer-overflow | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 21017 | crashes/ruby/ruby-asan-heap-buffer-overflow-624c672ddba9 |
| php | sanitizer | php:ubsan:spl_iterators.c:signed integer overflow: N + ADDR cannot be represented in type 'long int':spl_limit_it_seek\|zim_LimitIterator_rewind\|zend_call_function | ubsan: spl_iterators.c: signed integer overflow: 2 + 9223372036854775807 cannot be represented in type 'long int' in spl_limit_it_seek | 1 | 1 | yes | interp:1 | pooled:1 | php+python:1 | 21115 | crashes/php/php-ubsan-spl_iterators.c-signed-integer-overflow-N-ADDR-cannot-be-represented-i-0670dc777d25 |
| php | sanitizer | php:asan:heap-use-after-free:php_multisort_compare\|zend_sort_3\|zend_insert_sort | AddressSanitizer: heap-use-after-free in php_multisort_compare | 1 | 1 | yes | interp:1 | native:1 | php:1 | 21736 | crashes/php/php-asan-heap-use-after-free-php_multisort_compare-zend_sort_3-zend_insert_sort-9316f7f945d1 |

## Divergences

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| php | stdout | php:stdout:m test" &lt;> ng(N) X | stdout: 'm test"' against 'ng(17) " \t\x00 ltrim test"' | 1 | 1 | no | jit:1 | native:1 | php:1 | 10710 | divergences/php/php-stdout-m-test-ng-N-X-5f022ced5934 |
| js | exit | js:exit:InternalError: stack overflow 1 &lt;> ok 0 | exit: InternalError: stack overflow 1 against ok 0 | 1 | 1 | yes | smallstack:1 | pooled:1 | php+ruby:1 | 14326 | divergences/js/js-exit-InternalError-stack-overflow-1-ok-0-f35769fbdab8 |
| php | stdout | php:stdout:ta in SCRIPT on line N &lt;> eqfuzz-work/WORK/program.php on line N | stdout: 'ta in SCRIPT on line 145' against 'eqfuzz-work/WORK/program.php on line 145' | 1 | 0 | yes | jit:1 | native:1 | php:1 | 22959 | divergences/php/php-stdout-ta-in-SCRIPT-on-line-N-eqfuzz-work-WORK-program.php-on-line-N-b8b23c8a275b |

Suppressed: engine_introspection 433, nondeterministic 334, slow_mode 550, unrepeatable 37.

## Harness

Stage exceptions: 0.

Tasks lost to a dead or hung worker: 0. Queue: 500 programs, deepest generation 36. Runtime error classes seen: php 373, js 517, ruby 407.
