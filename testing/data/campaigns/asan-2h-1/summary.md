# Campaign asan-2h-1

Stopped: duration reached. 21052 tests from 14004 candidates, 42022 executions in 6910 s (3.05 tests/s). A test is one program lifted to one language and run in every mode of that language.

Options: `{"targets": ["php", "js", "ruby"], "arms": {"pooled": 1.0, "native": 1.0}, "modes": {"php": ["interp", "jit"], "js": ["default", "lowmem", "smallstack"], "ruby": ["interp"]}, "jobs": 3, "timeout": 5.0, "duration": 6900.0, "max_tests": null, "seed": 2, "queue_share": 0.5, "own_share": 0.0, "queue_size": 500, "queue_nodes": 800, "slow_ms": 1000.0, "interval": 30.0, "disk_limit_mb": 2048, "min_free_mb": 1024, "memory_limit_mb": 0.0, "corpus": "testing/data/ir", "pool_size": 400}`

Binaries: `{"php": {"binary": "/opt/seqfuzz/bin/php-asan", "flags": []}, "js": {"binary": "/opt/seqfuzz/bin/qjs-asan", "flags": []}, "ruby": {"binary": "/opt/seqfuzz/bin/ruby-asan", "flags": []}}`

## Pooled against native

| target | arm | tests | findings | /1000 | unique signatures | /1000 | divergences | /1000 | unique divergences | /1000 | survivors /1000 | % from queue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| php | pooled | 3524 | 5 | 1.42 | 4 | 1.14 | 0 | 0.0 | 0 | 0.0 | 412.03 | 50.14 |
| php | native | 3518 | 4 | 1.14 | 4 | 1.14 | 3 | 0.85 | 2 | 0.57 | 363.84 | 49.6 |
| js | pooled | 3524 | 0 | 0.0 | 0 | 0.0 | 60 | 17.03 | 8 | 2.27 | 556.47 | 50.14 |
| js | native | 3443 | 0 | 0.0 | 0 | 0.0 | 41 | 11.91 | 4 | 1.16 | 441.19 | 50.8 |
| ruby | pooled | 3524 | 0 | 0.0 | 0 | 0.0 | 0 | 0.0 | 0 | 0.0 | 529.8 | 50.14 |
| ruby | native | 3519 | 13 | 3.69 | 9 | 2.56 | 0 | 0.0 | 0 | 0.0 | 352.37 | 49.9 |

Unique signatures per 1,000 tests fall as a campaign gets longer, so compare arms only at similar test counts.

- crashes found only by pooled: 4, of which 3 do not occur in the unmutated ancestor seeds
- crashes found only by native: 13, of which 6 do not occur in the unmutated ancestor seeds
- divergences found only by pooled: 7, of which 2 do not occur in the unmutated ancestor seeds
- divergences found only by native: 5, of which 1 do not occur in the unmutated ancestor seeds

## Pooled arm by number of origin languages

| target | origins | tests | survivors /1000 | findings | divergences |
| --- | --- | --- | --- | --- | --- |
| php | 1 | 699 | 599.43 | 2 | 0 |
| php | 2 | 1354 | 493.35 | 3 | 0 |
| php | 3 | 880 | 339.77 | 0 | 0 |
| js | 1 | 699 | 765.38 | 0 | 0 |
| js | 2 | 1354 | 656.57 | 0 | 16 |
| js | 3 | 880 | 484.09 | 0 | 32 |
| ruby | 1 | 699 | 713.88 | 0 | 0 |
| ruby | 2 | 1354 | 619.65 | 0 | 0 |
| ruby | 3 | 880 | 436.36 | 0 | 0 |

## Run status by mode (% of syntax-valid tests)

| target | mode | runs | ok | error | timeout | crash | sanitizer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| php | interp | 7042 | 38.8 | 60.31 | 0.57 | 0.0 | 0.33 |
| php | jit | 7042 | 38.8 | 55.58 | 5.3 | 0.0 | 0.33 |
| js | default | 6964 | 49.97 | 46.42 | 3.6 | 0.0 | 0.0 |
| js | lowmem | 6964 | 49.47 | 50.09 | 0.45 | 0.0 | 0.0 |
| js | smallstack | 6964 | 49.94 | 46.45 | 3.6 | 0.0 | 0.0 |
| ruby | interp | 7043 | 44.11 | 54.42 | 1.28 | 0.03 | 0.16 |

Syntax-valid: php 100.0%, js 99.96%, ruby 100.0%.

## Findings

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ruby | sanitizer | ruby:asan:unknown-crash:vm_call0_body\|vm_call0_cc\|rb_funcallv_scope | AddressSanitizer: unknown-crash in vm_call0_body | 4 | 2 | no | interp:4 | native:4 | ruby:4 | 1498 | crashes/ruby/ruby-asan-unknown-crash-vm_call0_body-vm_call0_cc-rb_funcallv_scope-9fec4ea580f7 |
| ruby | sanitizer | ruby:asan:use-after-poison:heap_page_allocate\|heap_page_allocate_and_initialize\|heap_prepare | AddressSanitizer: use-after-poison in heap_page_allocate | 2 | 2 | no | interp:2 | native:2 | ruby:2 | 7531 | crashes/ruby/ruby-asan-use-after-poison-heap_page_allocate-heap_page_allocate_and_initialize--3d721c61e02f |
| php | sanitizer | php:ubsan:tm2unixtime.c:signed integer overflow: ADDR * N cannot be represented in type 'long long int':timelib_update_ts\|php_mktime\|zif_mktime | ubsan: tm2unixtime.c: signed integer overflow: 375299968958557 * 43200 cannot be represented in type 'long long int' in timelib_update_ts | 2 | 2 | no | interp:2 | pooled:2 | php:2 | 10701 | crashes/php/php-ubsan-tm2unixtime.c-signed-integer-overflow-ADDR-N-cannot-be-represented-in--7d180b0b638d |
| php | sanitizer | php:asan:SEGV:php_date_initialize\|zif_date_create_from_format\|ZEND_DO_FCALL_SPEC_RETVAL_USED_HANDLER | AddressSanitizer: SEGV in php_date_initialize | 1 | 1 | yes | interp:1 | pooled:1 | js+php:1 | 839 | crashes/php/php-asan-SEGV-php_date_initialize-zif_date_create_from_format-ZEND_DO_FCALL_SPEC-77d058a9aef7 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:memory_or\|io_buffer_or\|ractor_safe_call_cfunc_1 | [BUG] Segmentation fault at 0x0000ffff95108000 in memory_or | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 1063 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-memory_or-io_buffer_or-ractor_safe_call_cfun-7134ccf5fc66 |
| php | sanitizer | php:asan:heap-use-after-free:php_pcre_pce_decref\|spl_dual_it_free_storage\|zend_objects_store_del | AddressSanitizer: heap-use-after-free in php_pcre_pce_decref | 1 | 1 | no | interp:1 | pooled:1 | js+ruby:1 | 3584 | crashes/php/php-asan-heap-use-after-free-php_pcre_pce_decref-spl_dual_it_free_storage-zend_o-fe6c00d87023 |
| php | sanitizer | php:asan:heap-use-after-free:filter_item_dtor\|zend_hash_destroy\|zm_deactivate_user_filters | AddressSanitizer: heap-use-after-free in filter_item_dtor | 1 | 1 | yes | interp:1 | native:1 | php:1 | 3626 | crashes/php/php-asan-heap-use-after-free-filter_item_dtor-zend_hash_destroy-zm_deactivate_us-d72d8c94d405 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:RB_FL_TEST_RAW\|RSTRING_PTR\|pm_load_file | [BUG] Segmentation fault at 0x0000000000000004 in RB_FL_TEST_RAW | 1 | 1 | no | interp:1 | native:1 | ruby:1 | 3992 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-RB_FL_TEST_RAW-RSTRING_PTR-pm_load_file-b2180bff3550 |
| php | sanitizer | php:asan:SEGV:zim_DateTimeImmutable_createFromMutable\|ZEND_DO_FCALL_SPEC_RETVAL_USED_HANDLER\|execute_ex | AddressSanitizer: SEGV in zim_DateTimeImmutable_createFromMutable | 1 | 1 | no | interp:1 | native:1 | php:1 | 5345 | crashes/php/php-asan-SEGV-zim_DateTimeImmutable_createFromMutable-ZEND_DO_FCALL_SPEC_RETVAL_-5241ca414a0b |
| ruby | sanitizer | ruby:asan:heap-use-after-free:ruby_nonempty_memcpy\|io_buffer_read_U8\|rb_io_buffer_get_value | AddressSanitizer: heap-use-after-free in ruby_nonempty_memcpy | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 5469 | crashes/ruby/ruby-asan-heap-use-after-free-ruby_nonempty_memcpy-io_buffer_read_U8-rb_io_buffe-a187c00d777f |
| ruby | sanitizer | ruby:asan:heap-use-after-free | AddressSanitizer: heap-use-after-free | 1 | 0 | no | interp:1 | native:1 | ruby:1 | 7701 | crashes/ruby/ruby-asan-heap-use-after-free-9d41de81d60f |
| ruby | sanitizer | ruby:asan:heap-use-after-free:rb_ary_entry_internal\|vm_opt_aref\|vm_exec_core | AddressSanitizer: heap-use-after-free in rb_ary_entry_internal | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 9649 | crashes/ruby/ruby-asan-heap-use-after-free-rb_ary_entry_internal-vm_opt_aref-vm_exec_core-3b8c52b43cc3 |
| php | sanitizer | php:asan:heap-use-after-free:zend_gc_delref\|i_zval_ptr_dtor\|zval_ptr_dtor | AddressSanitizer: heap-use-after-free in zend_gc_delref | 1 | 1 | yes | interp:1 | native:1 | php:1 | 11115 | crashes/php/php-asan-heap-use-after-free-zend_gc_delref-i_zval_ptr_dtor-zval_ptr_dtor-40fe27b4b21f |
| ruby | sanitizer | ruby:asan:heap-buffer-overflow | AddressSanitizer: heap-buffer-overflow | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 12795 | crashes/ruby/ruby-asan-heap-buffer-overflow-624c672ddba9 |
| ruby | sanitizer | ruby:asan:heap-buffer-overflow:RVALUE_MARKED\|gc_mark_set\|gc_mark | AddressSanitizer: heap-buffer-overflow in RVALUE_MARKED | 1 | 1 | no | interp:1 | native:1 | ruby:1 | 13110 | crashes/ruby/ruby-asan-heap-buffer-overflow-RVALUE_MARKED-gc_mark_set-gc_mark-6ffb83c5eb36 |
| php | sanitizer | php:asan:heap-buffer-overflow:zend_string_frealloc\|php_stream_memory_set_option\|_php_stream_set_option | AddressSanitizer: heap-buffer-overflow in zend_string_frealloc | 1 | 1 | yes | interp:1 | native:1 | php:1 | 14055 | crashes/php/php-asan-heap-buffer-overflow-zend_string_frealloc-php_stream_memory_set_option--55e66c5c9265 |
| php | sanitizer | php:ubsan:zend_API.c:member access within null pointer of type 'struct zend_class_entry':_object_and_properties_init\|object_init_ex\|create_date_period_datetime | ubsan: zend_API.c: member access within null pointer of type 'struct zend_class_entry' in _object_and_properties_init | 1 | 1 | no | interp:1 | pooled:1 | php+ruby:1 | 18241 | crashes/php/php-ubsan-zend_API.c-member-access-within-null-pointer-of-type-struct-zend_class-5e6cb35799cb |

## Divergences

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| js | exit | js:exit:ok 0 &lt;> exit 1 without a message 1 | exit: ok 0 against exit 1 without a message 1 | 32 | 32 | yes | lowmem:32 | pooled:32 | js+php:7 js+php+python:5 js+php+python+ruby:9 js+php+ruby:11 | 4312 | divergences/js/js-exit-ok-0-exit-1-without-a-message-1-c249f4e04c69 |
| js | exit | js:exit:SyntaxError: expecting X 1 &lt;> InternalError: out of memory 1 | exit: SyntaxError: expecting X 1 against InternalError: out of memory 1 | 18 | 18 | no | lowmem:18 | native:18 | js:18 | 14615 | divergences/js/js-exit-SyntaxError-expecting-X-1-InternalError-out-of-memory-1-4e416751a0a1 |
| js | exit | js:exit:InternalError: out of memory 1 &lt;> exit 1 without a message 1 | exit: InternalError: out of memory 1 against exit 1 without a message 1 | 17 | 17 | yes | lowmem:17 | native:17 | js:17 | 15996 | divergences/js/js-exit-InternalError-out-of-memory-1-exit-1-without-a-message-1-d44d34441150 |
| js | exit | js:exit:exit 1 without a message 1 &lt;> InternalError: out of memory 1 | exit: exit 1 without a message 1 against InternalError: out of memory 1 | 8 | 8 | yes | lowmem:8 | native:5 pooled:3 | js:5 js+php:1 js+php+python+ruby:1 js+php+ruby:1 | 12816 | divergences/js/js-exit-exit-1-without-a-message-1-InternalError-out-of-memory-1-e5f6f174bde3 |
| js | exit | js:exit:SyntaxError: expecting X 1 &lt;> exit 1 without a message 1 | exit: SyntaxError: expecting X 1 against exit 1 without a message 1 | 7 | 7 | yes | lowmem:7 | pooled:7 | js+php+python:1 js+php+python+ruby:1 js+php+ruby:5 | 6695 | divergences/js/js-exit-SyntaxError-expecting-X-1-exit-1-without-a-message-1-f10c412c6c88 |
| js | exit | js:exit:TypeError: invalid value used as WeakSet key 1 &lt;> InternalError: out of memory 1 | exit: TypeError: invalid value used as WeakSet key 1 against InternalError: out of memory 1 | 6 | 6 | yes | lowmem:6 | pooled:6 | js+php+python+ruby:1 js+php+ruby:5 | 4799 | divergences/js/js-exit-TypeError-invalid-value-used-as-WeakSet-key-1-InternalError-out-of-memor-25506ec6efad |
| js | exit | js:exit:ok 0 &lt;> InternalError: out of memory 1 | exit: ok 0 against InternalError: out of memory 1 | 5 | 5 | yes | lowmem:5 | pooled:5 | js+php:2 js+php+python:1 js+python+ruby:1 python+ruby:1 | 2912 | divergences/js/js-exit-ok-0-InternalError-out-of-memory-1-41082a2205ec |
| js | exit | js:exit:TypeError: not a function 1 &lt;> InternalError: out of memory 1 | exit: TypeError: not a function 1 against InternalError: out of memory 1 | 5 | 5 | yes | lowmem:5 | pooled:5 | js+php:4 js+php+ruby:1 | 4106 | divergences/js/js-exit-TypeError-not-a-function-1-InternalError-out-of-memory-1-00e570f80c6a |
| php | stdout | php:stdout:ing(N) X &lt;> ng(N) X | stdout: 'ing(1) "B"' against 'ng(1) "B"' | 2 | 1 | yes | jit:2 | native:2 | php:2 | 10956 | divergences/php/php-stdout-ing-N-X-ng-N-X-3f89a64c43ac |
| js | stdout | js:stdout:OK &lt;> FAIL | stdout: 'OK' against 'FAIL' | 1 | 0 | no | lowmem:1 | pooled:1 | php+python+ruby:1 | 3023 | divergences/js/js-stdout-OK-FAIL-f9c4214eae0e |
| js | exit | js:exit:Error: bad value for N: N, expected: N 1 &lt;> InternalError: out of memory 1 | exit: Error: bad value for N: N, expected: N 1 against InternalError: out of memory 1 | 1 | 1 | yes | lowmem:1 | native:1 | js:1 | 15449 | divergences/js/js-exit-Error-bad-value-for-N-N-expected-N-1-InternalError-out-of-memory-1-267fc3aa60d4 |
| php | stdout | php:stdout:(N) X &lt;> ing(N) X | stdout: '(1) "B"' against 'ing(1) "B"' | 1 | 1 | yes | jit:1 | native:1 | php:1 | 15564 | divergences/php/php-stdout-N-X-ing-N-X-7ce251c56705 |
| js | exit | js:exit:ok 0 &lt;> InternalError: stack overflow 1 | exit: ok 0 against InternalError: stack overflow 1 | 1 | 1 | no | smallstack:1 | pooled:1 | php+ruby:1 | 20375 | divergences/js/js-exit-ok-0-InternalError-stack-overflow-1-f1a6434511e1 |

Suppressed: engine_introspection 230, nondeterministic 380, slow_mode 343, unrepeatable 60.

## Harness

Stage exceptions: 0.

Tasks lost to a dead or hung worker: 0. Queue: 500 programs, deepest generation 79. Runtime error classes seen: php 339, js 540, ruby 419.
