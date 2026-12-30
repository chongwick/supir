# Campaign asan-2h-2

Stopped: duration reached. 24243 tests from 16167 candidates, 48528 executions in 6907 s (3.51 tests/s). A test is one program lifted to one language and run in every mode of that language.

Options: `{"targets": ["php", "js", "ruby"], "arms": {"pooled": 1.0, "native": 1.0}, "modes": {"php": ["interp", "jit"], "js": ["default", "lowmem", "smallstack"], "ruby": ["interp"]}, "jobs": 3, "timeout": 5.0, "duration": 6900.0, "max_tests": null, "seed": 3, "queue_share": 0.5, "own_share": 0.0, "queue_size": 500, "queue_nodes": 800, "slow_ms": 1000.0, "interval": 30.0, "disk_limit_mb": 2048, "min_free_mb": 1024, "memory_limit_mb": 0.0, "corpus": "testing/data/ir", "pool_size": 400}`

Binaries: `{"php": {"binary": "/opt/seqfuzz/bin/php-asan", "flags": []}, "js": {"binary": "/opt/seqfuzz/bin/qjs-asan", "flags": []}, "ruby": {"binary": "/opt/seqfuzz/bin/ruby-asan", "flags": []}}`

## Pooled against native

| target | arm | tests | findings | /1000 | unique signatures | /1000 | divergences | /1000 | unique divergences | /1000 | survivors /1000 | % from queue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| php | pooled | 4038 | 2 | 0.5 | 2 | 0.5 | 0 | 0.0 | 0 | 0.0 | 418.03 | 49.93 |
| php | native | 4091 | 15 | 3.67 | 13 | 3.18 | 0 | 0.0 | 0 | 0.0 | 466.88 | 48.64 |
| js | pooled | 4038 | 0 | 0.0 | 0 | 0.0 | 17 | 4.21 | 5 | 1.24 | 580.49 | 49.93 |
| js | native | 4045 | 0 | 0.0 | 0 | 0.0 | 25 | 6.18 | 3 | 0.74 | 400.25 | 50.85 |
| ruby | pooled | 4038 | 3 | 0.74 | 3 | 0.74 | 0 | 0.0 | 0 | 0.0 | 507.92 | 49.93 |
| ruby | native | 3993 | 6 | 1.5 | 5 | 1.25 | 0 | 0.0 | 0 | 0.0 | 554.97 | 49.24 |

Unique signatures per 1,000 tests fall as a campaign gets longer, so compare arms only at similar test counts.

- crashes found only by pooled: 4, of which 0 do not occur in the unmutated ancestor seeds
- crashes found only by native: 17, of which 2 do not occur in the unmutated ancestor seeds
- divergences found only by pooled: 5, of which 2 do not occur in the unmutated ancestor seeds
- divergences found only by native: 3, of which 3 do not occur in the unmutated ancestor seeds

## Pooled arm by number of origin languages

| target | origins | tests | survivors /1000 | findings | divergences |
| --- | --- | --- | --- | --- | --- |
| php | 1 | 794 | 651.13 | 1 | 0 |
| php | 2 | 1594 | 488.71 | 1 | 0 |
| php | 3 | 1204 | 261.63 | 0 | 0 |
| js | 1 | 794 | 803.53 | 0 | 2 |
| js | 2 | 1594 | 666.88 | 0 | 10 |
| js | 3 | 1204 | 427.74 | 0 | 5 |
| ruby | 1 | 794 | 721.66 | 2 | 0 |
| ruby | 2 | 1594 | 594.1 | 0 | 0 |
| ruby | 3 | 1204 | 357.14 | 1 | 0 |

## Run status by mode (% of syntax-valid tests)

| target | mode | runs | ok | error | timeout | crash | sanitizer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| php | interp | 8129 | 44.26 | 55.06 | 0.39 | 0.01 | 0.27 |
| php | jit | 8129 | 44.27 | 55.01 | 0.43 | 0.01 | 0.27 |
| js | default | 8078 | 49.06 | 46.01 | 4.93 | 0.0 | 0.0 |
| js | lowmem | 8078 | 51.72 | 47.7 | 0.58 | 0.0 | 0.0 |
| js | smallstack | 8078 | 49.02 | 46.05 | 4.93 | 0.0 | 0.0 |
| ruby | interp | 8031 | 53.13 | 45.71 | 1.05 | 0.04 | 0.07 |

Syntax-valid: php 100.0%, js 99.94%, ruby 100.0%.

## Findings

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ruby | sanitizer | ruby:asan:unknown-crash:vm_call0_body\|vm_call0_cc\|rb_funcallv_scope | AddressSanitizer: unknown-crash in vm_call0_body | 3 | 3 | no | interp:3 | native:2 pooled:1 | js+python+ruby:1 ruby:2 | 2093 | crashes/ruby/ruby-asan-unknown-crash-vm_call0_body-vm_call0_cc-rb_funcallv_scope-9fec4ea580f7 |
| php | sanitizer | php:ubsan:php_mbregex.c:signed integer overflow: -ADDR - N cannot be represented in type 'long int':zif_mb_split\|ZEND_DO_ICALL_SPEC_RETVAL_USED_HANDLER\|execute_ex | ubsan: php_mbregex.c: signed integer overflow: -9223372036854775808 - 1 cannot be represented in type 'long int' in zif_mb_split | 2 | 2 | yes | interp:2 | native:2 | php:2 | 808 | crashes/php/php-ubsan-php_mbregex.c-signed-integer-overflow--ADDR---N-cannot-be-represented--61eea3ff4058 |
| php | sanitizer | php:ubsan:array.c:signed integer overflow: -ADDR * -N cannot be represented in type 'long int':zif_array_product\|ZEND_DO_ICALL_SPEC_RETVAL_USED_HANDLER\|execute_ex | ubsan: array.c: signed integer overflow: -9223372036854775808 * -1 cannot be represented in type 'long int' in zif_array_product | 2 | 2 | yes | interp:2 | native:2 | php:2 | 18164 | crashes/php/php-ubsan-array.c-signed-integer-overflow--ADDR--N-cannot-be-represented-in-type-7f3b3fa2c843 |
| ruby | sanitizer | ruby:asan:use-after-poison | AddressSanitizer: use-after-poison | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 1497 | crashes/ruby/ruby-asan-use-after-poison-d1fa5a9eb407 |
| php | assertion | php:assert:php-asan: php_reflection.c:N: zim_ReflectionEnumBackedCase_getBackingValue: Assertion `intern->ce->enum_backing_type != N' failed. | php-asan: /tmp/build/ext/reflection/php_reflection.c:7021: zim_ReflectionEnumBackedCase_getBackingValue: Assertion `intern->ce->enum_backing_type != 0' failed. | 1 | 1 | yes | interp:1 | native:1 | php:1 | 1993 | crashes/php/php-assert-php-asan-php_reflection.c-N-zim_ReflectionEnumBackedCase_getBackingVa-f4c917aedc23 |
| php | sanitizer | php:ubsan:zend_stack.c:null pointer passed as argument N, which is declared to never be null:zend_stack_push\|php_output_handler_start\|php_output_start_user | ubsan: zend_stack.c: null pointer passed as argument 1, which is declared to never be null in zend_stack_push | 1 | 1 | yes | interp:1 | native:1 | php:1 | 3441 | crashes/php/php-ubsan-zend_stack.c-null-pointer-passed-as-argument-N-which-is-declared-to-ne-744f15814c4e |
| php | sanitizer | php:ubsan:pack.c:signed integer overflow: ADDR + N cannot be represented in type 'int':zif_pack\|ZEND_DO_ICALL_SPEC_RETVAL_USED_HANDLER\|execute_ex | ubsan: pack.c: signed integer overflow: 2147483647 + 1 cannot be represented in type 'int' in zif_pack | 1 | 1 | yes | interp:1 | native:1 | php:1 | 6887 | crashes/php/php-ubsan-pack.c-signed-integer-overflow-ADDR-N-cannot-be-represented-in-type-in-6063a611bff7 |
| ruby | sanitizer | ruby:asan:to call malloc_usable_size() for pointer which is not owned:objspace_malloc_size\|rb_gc_impl_realloc\|ruby_sized_xrealloc2_body | AddressSanitizer: to call malloc_usable_size() for pointer which is not owned in objspace_malloc_size | 1 | 1 | yes | interp:1 | pooled:1 | ruby:1 | 10056 | crashes/ruby/ruby-asan-to-call-malloc_usable_size-for-pointer-which-is-not-owned-objspace_mal-5a6b4f8fb2cf |
| php | sanitizer | php:asan:heap-use-after-free:spl_array_set_array\|zim_ArrayIterator___construct\|ZEND_DO_FCALL_SPEC_RETVAL_USED_HANDLER | AddressSanitizer: heap-use-after-free in spl_array_set_array | 1 | 1 | yes | interp:1 | pooled:1 | js+php:1 | 11127 | crashes/php/php-asan-heap-use-after-free-spl_array_set_array-zim_ArrayIterator___construct-Z-4ca9e22ba7f1 |
| php | sanitizer | php:ubsan:spl_directory.c:member access within null pointer of type 'union zend_function':spl_filesystem_file_read_line_ex\|spl_filesystem_file_read_line\|zim_SplFileObject_next | ubsan: spl_directory.c: member access within null pointer of type 'union zend_function' in spl_filesystem_file_read_line_ex | 1 | 1 | no | interp:1 | native:1 | php:1 | 12477 | crashes/php/php-ubsan-spl_directory.c-member-access-within-null-pointer-of-type-union-zend_f-190dc994d2cd |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:RB_BUILTIN_TYPE\|rbimpl_RB_TYPE_P_fastpath\|RB_TYPE_P | [BUG] Segmentation fault at 0x0000000000000020 in RB_BUILTIN_TYPE | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 14429 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-RB_BUILTIN_TYPE-rbimpl_RB_TYPE_P_fastpath-RB-52d7337538c5 |
| php | sanitizer | php:asan:heap-use-after-free:php_multisort_compare\|zend_sort_3\|zend_insert_sort | AddressSanitizer: heap-use-after-free in php_multisort_compare | 1 | 1 | yes | interp:1 | native:1 | php:1 | 14638 | crashes/php/php-asan-heap-use-after-free-php_multisort_compare-zend_sort_3-zend_insert_sort-9316f7f945d1 |
| php | sanitizer | php:ubsan:zend_operators.c:member access within null pointer of type 'struct zend_string':concat_function\|ZEND_CONCAT_SPEC_CV_CV_HANDLER\|execute_ex | ubsan: zend_operators.c: member access within null pointer of type 'struct zend_string' in concat_function | 1 | 1 | yes | interp:1 | native:1 | php:1 | 15175 | crashes/php/php-ubsan-zend_operators.c-member-access-within-null-pointer-of-type-struct-zend-322b96e04010 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:get_bin\|find_table_entry_ind\|rb_st_lookup | [BUG] Segmentation fault at 0x0000000000000006 in get_bin | 1 | 1 | yes | interp:1 | pooled:1 | ruby:1 | 15196 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-get_bin-find_table_entry_ind-rb_st_lookup-a9a8cdeded71 |
| php | sanitizer | php:ubsan:spl_iterators.c:signed integer overflow: ADDR + ADDR cannot be represented in type 'long int':spl_limit_it_seek\|zim_LimitIterator_rewind\|zend_call_function | ubsan: spl_iterators.c: signed integer overflow: 9223372036854775807 + 9223372036854775807 cannot be represented in type 'long int' in spl_limit_it_seek | 1 | 1 | yes | interp:1 | pooled:1 | php:1 | 15219 | crashes/php/php-ubsan-spl_iterators.c-signed-integer-overflow-ADDR-ADDR-cannot-be-represente-d595b2b2f0f5 |
| php | sanitizer | php:asan:heap-buffer-overflow:zend_string_frealloc\|php_stream_memory_set_option\|_php_stream_set_option | AddressSanitizer: heap-buffer-overflow in zend_string_frealloc | 1 | 1 | yes | interp:1 | native:1 | php:1 | 16634 | crashes/php/php-asan-heap-buffer-overflow-zend_string_frealloc-php_stream_memory_set_option--55e66c5c9265 |
| php | sanitizer | php:asan:SEGV:php_date_initialize\|zif_date_create_from_format\|ZEND_DO_FCALL_SPEC_RETVAL_USED_HANDLER | AddressSanitizer: SEGV in php_date_initialize | 1 | 1 | yes | interp:1 | native:1 | php:1 | 19093 | crashes/php/php-asan-SEGV-php_date_initialize-zif_date_create_from_format-ZEND_DO_FCALL_SPEC-77d058a9aef7 |
| php | sanitizer | php:asan:SEGV:kill\|zend_string_safe_falloc\|zend_string_finit | AddressSanitizer: SEGV in kill | 1 | 1 | yes | interp:1 | native:1 | php:1 | 19677 | crashes/php/php-asan-SEGV-kill-zend_string_safe_falloc-zend_string_finit-4d2eee6e0d16 |
| php | sanitizer | php:asan:heap-use-after-free:php_pcre_pce_decref\|spl_dual_it_free_storage\|zend_objects_store_del | AddressSanitizer: heap-use-after-free in php_pcre_pce_decref | 1 | 1 | yes | interp:1 | native:1 | php:1 | 20629 | crashes/php/php-asan-heap-use-after-free-php_pcre_pce_decref-spl_dual_it_free_storage-zend_o-fe6c00d87023 |
| php | sanitizer | php:ubsan:tm2unixtime.c:signed integer overflow: ADDR * N cannot be represented in type 'long long int':timelib_update_ts\|php_mktime\|zif_gmmktime | ubsan: tm2unixtime.c: signed integer overflow: 137075498908336189 * 43200 cannot be represented in type 'long long int' in timelib_update_ts | 1 | 1 | no | interp:1 | native:1 | php:1 | 21598 | crashes/php/php-ubsan-tm2unixtime.c-signed-integer-overflow-ADDR-N-cannot-be-represented-in--491b4ee4e65f |
| ruby | sanitizer | ruby:asan:heap-use-after-free | AddressSanitizer: heap-use-after-free | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 22588 | crashes/ruby/ruby-asan-heap-use-after-free-9d41de81d60f |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:onigenc_with_ascii_strnicmp\|onigenc_minimum_property_name_to_ctype\|fetch_char_property_to_ctype | [BUG] Segmentation fault at 0x0000aaaa48f83272 in onigenc_with_ascii_strnicmp | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 23944 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-onigenc_with_ascii_strnicmp-onigenc_minimum_-ace6e187282d |

## Divergences

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| js | exit | js:exit:ok 0 &lt;> InternalError: out of memory 1 | exit: ok 0 against InternalError: out of memory 1 | 17 | 17 | no | lowmem:17 | native:17 | js:17 | 4052 | divergences/js/js-exit-ok-0-InternalError-out-of-memory-1-41082a2205ec |
| js | stdout | js:stdout:%s: %s &lt;> no line | stdout: '%s: %s' against 'no line' | 8 | 8 | no | smallstack:8 | pooled:8 | js+php+python:1 php+python:4 php+python+ruby:3 | 6782 | divergences/js/js-stdout-s-s-no-line-c2fd347e93df |
| js | exit | js:exit:SyntaxError: unexpected character 1 &lt;> InternalError: out of memory 1 | exit: SyntaxError: unexpected character 1 against InternalError: out of memory 1 | 5 | 5 | no | lowmem:5 | native:5 | js:5 | 11094 | divergences/js/js-exit-SyntaxError-unexpected-character-1-InternalError-out-of-memory-1-6ca683275989 |
| js | stdout | js:stdout:N &lt;> no line | stdout: '0' against 'no line' | 3 | 3 | no | smallstack:3 | pooled:3 | js+php:3 | 12148 | divergences/js/js-stdout-N-no-line-b384c3775e2e |
| js | exit | js:exit:SyntaxError: unexpected character 1 &lt;> SyntaxError: stack overflow 1 | exit: SyntaxError: unexpected character 1 against SyntaxError: stack overflow 1 | 3 | 3 | yes | smallstack:3 | pooled:3 | js+php+ruby:1 php+ruby:2 | 16037 | divergences/js/js-exit-SyntaxError-unexpected-character-1-SyntaxError-stack-overflow-1-0be329a04eb3 |
| js | exit | js:exit:InternalError: out of memory 1 &lt;> exit 1 without a message 1 | exit: InternalError: out of memory 1 against exit 1 without a message 1 | 3 | 3 | no | lowmem:3 | native:3 | js:3 | 16806 | divergences/js/js-exit-InternalError-out-of-memory-1-exit-1-without-a-message-1-d44d34441150 |
| js | exit | js:exit:ok 0 &lt;> SyntaxError: stack overflow 1 | exit: ok 0 against SyntaxError: stack overflow 1 | 2 | 2 | yes | smallstack:2 | pooled:2 | php:2 | 9075 | divergences/js/js-exit-ok-0-SyntaxError-stack-overflow-1-54abed847769 |
| js | exit | js:exit:SyntaxError: expecting X 1 &lt;> SyntaxError: stack overflow 1 | exit: SyntaxError: expecting X 1 against SyntaxError: stack overflow 1 | 1 | 1 | yes | smallstack:1 | pooled:1 | php+ruby:1 | 10742 | divergences/js/js-exit-SyntaxError-expecting-X-1-SyntaxError-stack-overflow-1-8e901d2de64b |

Suppressed: engine_introspection 271, nondeterministic 637, slow_mode 93.

## Harness

Stage exceptions: 0.

Tasks lost to a dead or hung worker: 0. Queue: 500 programs, deepest generation 74. Runtime error classes seen: php 412, js 536, ruby 432.
