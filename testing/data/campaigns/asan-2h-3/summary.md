# Campaign asan-2h-3

Stopped: duration reached. 25482 tests from 17060 candidates, 50882 executions in 6904 s (3.69 tests/s). A test is one program lifted to one language and run in every mode of that language.

Options: `{"targets": ["php", "js", "ruby"], "arms": {"pooled": 1.0, "native": 1.0}, "modes": {"php": ["interp", "jit"], "js": ["default", "lowmem", "smallstack"], "ruby": ["interp"]}, "jobs": 3, "timeout": 5.0, "duration": 6900.0, "max_tests": null, "seed": 4, "queue_share": 0.5, "own_share": 0.0, "queue_size": 500, "queue_nodes": 800, "slow_ms": 1000.0, "interval": 30.0, "disk_limit_mb": 2048, "min_free_mb": 1024, "memory_limit_mb": 0.0, "corpus": "testing/data/ir", "pool_size": 400}`

Binaries: `{"php": {"binary": "/opt/seqfuzz/bin/php-asan", "flags": []}, "js": {"binary": "/opt/seqfuzz/bin/qjs-asan", "flags": []}, "ruby": {"binary": "/opt/seqfuzz/bin/ruby-asan", "flags": []}}`

## Pooled against native

| target | arm | tests | findings | /1000 | unique signatures | /1000 | divergences | /1000 | unique divergences | /1000 | survivors /1000 | % from queue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| php | pooled | 4211 | 4 | 0.95 | 3 | 0.71 | 1 | 0.24 | 1 | 0.24 | 413.2 | 50.91 |
| php | native | 4327 | 6 | 1.39 | 6 | 1.39 | 5 | 1.16 | 1 | 0.23 | 549.57 | 49.34 |
| js | pooled | 4211 | 0 | 0.0 | 0 | 0.0 | 114 | 27.07 | 7 | 1.66 | 548.8 | 50.91 |
| js | native | 4223 | 0 | 0.0 | 0 | 0.0 | 0 | 0.0 | 0 | 0.0 | 488.75 | 49.14 |
| ruby | pooled | 4211 | 2 | 0.47 | 2 | 0.47 | 0 | 0.0 | 0 | 0.0 | 506.29 | 50.91 |
| ruby | native | 4299 | 13 | 3.02 | 7 | 1.63 | 0 | 0.0 | 0 | 0.0 | 445.45 | 49.29 |

Unique signatures per 1,000 tests fall as a campaign gets longer, so compare arms only at similar test counts.

- crashes found only by pooled: 4, of which 1 do not occur in the unmutated ancestor seeds
- crashes found only by native: 12, of which 3 do not occur in the unmutated ancestor seeds
- divergences found only by pooled: 7, of which 6 do not occur in the unmutated ancestor seeds
- divergences found only by native: 0, of which 0 do not occur in the unmutated ancestor seeds

## Pooled arm by number of origin languages

| target | origins | tests | survivors /1000 | findings | divergences |
| --- | --- | --- | --- | --- | --- |
| php | 1 | 797 | 609.79 | 2 | 1 |
| php | 2 | 1672 | 462.32 | 1 | 0 |
| php | 3 | 1209 | 288.67 | 1 | 0 |
| js | 1 | 797 | 787.95 | 0 | 1 |
| js | 2 | 1672 | 638.76 | 0 | 1 |
| js | 3 | 1209 | 402.81 | 0 | 43 |
| ruby | 1 | 797 | 727.73 | 0 | 0 |
| ruby | 2 | 1672 | 577.15 | 1 | 0 |
| ruby | 3 | 1209 | 364.76 | 1 | 0 |

## Run status by mode (% of syntax-valid tests)

| target | mode | runs | ok | error | timeout | crash | sanitizer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| php | interp | 8538 | 48.23 | 51.3 | 0.27 | 0.02 | 0.18 |
| php | jit | 8538 | 48.25 | 51.26 | 0.28 | 0.02 | 0.18 |
| js | default | 8431 | 51.89 | 47.72 | 0.39 | 0.0 | 0.0 |
| js | lowmem | 8431 | 51.71 | 47.99 | 0.3 | 0.0 | 0.0 |
| js | smallstack | 8431 | 51.9 | 47.72 | 0.38 | 0.0 | 0.0 |
| ruby | interp | 8510 | 47.56 | 51.47 | 0.8 | 0.06 | 0.12 |

Syntax-valid: php 100.0%, js 99.96%, ruby 100.0%.

## Findings

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ruby | sanitizer | ruby:asan:unknown-crash:vm_call0_body\|vm_call0_cc\|rb_funcallv_scope | AddressSanitizer: unknown-crash in vm_call0_body | 7 | 6 | no | interp:7 | native:7 | ruby:7 | 788 | crashes/ruby/ruby-asan-unknown-crash-vm_call0_body-vm_call0_cc-rb_funcallv_scope-9fec4ea580f7 |
| php | sanitizer | php:asan:heap-use-after-free:php_pcre_pce_decref\|spl_dual_it_free_storage\|zend_objects_store_del | AddressSanitizer: heap-use-after-free in php_pcre_pce_decref | 2 | 2 | no | interp:2 | pooled:2 | php+python+ruby:1 php+ruby:1 | 973 | crashes/php/php-asan-heap-use-after-free-php_pcre_pce_decref-spl_dual_it_free_storage-zend_o-fe6c00d87023 |
| php | sanitizer | php:ubsan:array.c:negation of -ADDR cannot be represented in type 'long int'; cast to an unsigned type to negate this value to itself:zif_array_pad\|ZEND_DO_ICALL_SPEC_RETVAL_USED_HANDLER\|execute_ex | ubsan: array.c: negation of -9223372036854775808 cannot be represented in type 'long int'; cast to an unsigned type to negate this value to itself in zif_array_pad | 2 | 2 | yes | interp:2 | native:1 pooled:1 | php:2 | 20455 | crashes/php/php-ubsan-array.c-negation-of--ADDR-cannot-be-represented-in-type-long-int-cast--0167ec723047 |
| php | sanitizer | php:ubsan:array.c:signed integer overflow: N + ADDR cannot be represented in type 'long int':php_splice\|zif_array_splice\|ZEND_DO_ICALL_SPEC_RETVAL_USED_HANDLER | ubsan: array.c: signed integer overflow: 1 + 9223372036854775807 cannot be represented in type 'long int' in php_splice | 1 | 1 | yes | interp:1 | native:1 | php:1 | 98 | crashes/php/php-ubsan-array.c-signed-integer-overflow-N-ADDR-cannot-be-represented-in-type-l-d24a2a71d614 |
| php | sanitizer | php:asan:heap-use-after-free:zend_gc_delref\|zend_object_release\|spl_object_storage_dtor | AddressSanitizer: heap-use-after-free in zend_gc_delref | 1 | 1 | yes | interp:1 | native:1 | php:1 | 4828 | crashes/php/php-asan-heap-use-after-free-zend_gc_delref-zend_object_release-spl_object_stora-7c113a82bed8 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:RVALUE_MARKED\|gc_mark_set\|gc_mark | [BUG] Segmentation fault at 0x0000000000000000 in RVALUE_MARKED | 1 | 1 | no | interp:1 | native:1 | ruby:1 | 4869 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-RVALUE_MARKED-gc_mark_set-gc_mark-82307fd8f845 |
| php | sanitizer | php:ubsan:tm2unixtime.c:signed integer overflow: -ADDR * N cannot be represented in type 'long long int':timelib_update_ts\|php_mktime\|zif_mktime | ubsan: tm2unixtime.c: signed integer overflow: -6405119470023940 * 43200 cannot be represented in type 'long long int' in timelib_update_ts | 1 | 1 | no | interp:1 | native:1 | php:1 | 12182 | crashes/php/php-ubsan-tm2unixtime.c-signed-integer-overflow--ADDR-N-cannot-be-represented-in-f431fd9fe122 |
| ruby | sanitizer | ruby:asan:heap-use-after-free:ruby_nonempty_memcpy\|io_buffer_read_U8\|rb_io_buffer_get_value | AddressSanitizer: heap-use-after-free in ruby_nonempty_memcpy | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 12272 | crashes/ruby/ruby-asan-heap-use-after-free-ruby_nonempty_memcpy-io_buffer_read_U8-rb_io_buffe-a187c00d777f |
| php | sanitizer | php:asan:heap-use-after-free:filter_item_dtor\|zend_hash_destroy\|zm_deactivate_user_filters | AddressSanitizer: heap-use-after-free in filter_item_dtor | 1 | 1 | yes | interp:1 | native:1 | php:1 | 13134 | crashes/php/php-asan-heap-use-after-free-filter_item_dtor-zend_hash_destroy-zm_deactivate_us-d72d8c94d405 |
| php | assertion | php:assert:php-asan: zend_execute_API.c:N: shutdown_executor: Assertion `(executor_globals.trampoline).common.function_name == ((void *)N) \|\| (compiler_globals.unclean_shutdown)' failed. | php-asan: /tmp/build/Zend/zend_execute_API.c:504: shutdown_executor: Assertion `(executor_globals.trampoline).common.function_name == ((void *)0) \|\| (compiler_globals.unclean_shutdown)' failed. | 1 | 1 | yes | interp:1 | pooled:1 | php:1 | 15448 | crashes/php/php-assert-php-asan-zend_execute_API.c-N-shutdown_executor-Assertion-executor_gl-f21bc444dd1e |
| ruby | sanitizer | ruby:asan:heap-use-after-free | AddressSanitizer: heap-use-after-free | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 15633 | crashes/ruby/ruby-asan-heap-use-after-free-9d41de81d60f |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:get_bin\|find_table_entry_ind\|rb_st_lookup | [BUG] Segmentation fault at 0x0000000000000006 in get_bin | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 18062 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-get_bin-find_table_entry_ind-rb_st_lookup-a9a8cdeded71 |
| php | assertion | php:assert:php-asan: zend_operators.c:N: _zendi_try_convert_scalar_to_number: Assertion `N' failed. | php-asan: /tmp/build/Zend/zend_operators.c:312: _zendi_try_convert_scalar_to_number: Assertion `0' failed. | 1 | 1 | yes | interp:1 | native:1 | php:1 | 18258 | crashes/php/php-assert-php-asan-zend_operators.c-N-_zendi_try_convert_scalar_to_number-Asser-cafe8f7c134b |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:rb_float_noflonum_value\|rb_float_value_inline\|flo_cmp | [BUG] Segmentation fault at 0x0000000000000034 in rb_float_noflonum_value | 1 | 1 | yes | interp:1 | pooled:1 | js+ruby:1 | 19732 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-rb_float_noflonum_value-rb_float_value_inlin-6766144b0235 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:RB_BUILTIN_TYPE\|rbimpl_RB_TYPE_P_fastpath\|RB_TYPE_P | [BUG] Segmentation fault at 0x0000000000000020 in RB_BUILTIN_TYPE | 1 | 1 | yes | interp:1 | pooled:1 | js+php+ruby:1 | 21222 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-RB_BUILTIN_TYPE-rbimpl_RB_TYPE_P_fastpath-RB-52d7337538c5 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:onigenc_is_mbc_newline_0x0a\|match_at\|onig_search_gpos | [BUG] Segmentation fault at 0x0000000000000000 in onigenc_is_mbc_newline_0x0a | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 21487 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-onigenc_is_mbc_newline_0x0a-match_at-onig_se-7fcf65414e9b |
| ruby | sanitizer | ruby:asan:dynamic-stack-buffer-overflow:code_to_mbc\|rb_enc_mbcput\|rb_str_concat | AddressSanitizer: dynamic-stack-buffer-overflow in code_to_mbc | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 23050 | crashes/ruby/ruby-asan-dynamic-stack-buffer-overflow-code_to_mbc-rb_enc_mbcput-rb_str_concat-7968cfa716ba |

## Divergences

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| js | exit | js:exit:TypeError: cannot read property X of undefined 1 &lt;> InternalError: out of memory 1 | exit: TypeError: cannot read property X of undefined 1 against InternalError: out of memory 1 | 70 | 70 | no | lowmem:70 | pooled:70 | js+php+python+ruby:39 js+python+ruby:31 | 6484 | divergences/js/js-exit-TypeError-cannot-read-property-X-of-undefined-1-InternalError-out-of-mem-ffbb92fd2a77 |
| js | exit | js:exit:ok 0 &lt;> InternalError: out of memory 1 | exit: ok 0 against InternalError: out of memory 1 | 20 | 20 | no | lowmem:20 | pooled:20 | js+php+python:1 js+php+python+ruby:18 php+python:1 | 10976 | divergences/js/js-exit-ok-0-InternalError-out-of-memory-1-41082a2205ec |
| js | exit | js:exit:TypeError: x is not iterable 1 &lt;> InternalError: out of memory 1 | exit: TypeError: x is not iterable 1 against InternalError: out of memory 1 | 11 | 11 | no | lowmem:11 | pooled:11 | js+php+python+ruby:11 | 13159 | divergences/js/js-exit-TypeError-x-is-not-iterable-1-InternalError-out-of-memory-1-bc6e68a66c5e |
| php | stdout | php:stdout:string(N) X &lt;> string(N) X seed db8143566794a4ed | stdout: 'string(14) "615c6bf000bebe"' against 'string(14) "615c6bf0007866"' | 6 | 6 | yes | jit:6 | native:5 pooled:1 | php:6 | 3616 | divergences/php/php-stdout-string-N-X-string-N-X-seed-db8143566794a4ed-6f39410f565f |
| js | exit | js:exit:TypeError: cannot read property X of null 1 &lt;> InternalError: out of memory 1 | exit: TypeError: cannot read property X of null 1 against InternalError: out of memory 1 | 5 | 5 | no | lowmem:5 | pooled:5 | js+python+ruby:5 | 17218 | divergences/js/js-exit-TypeError-cannot-read-property-X-of-null-1-InternalError-out-of-memory-1-8a73ed58e847 |
| js | exit | js:exit:TypeError: not an object 1 &lt;> InternalError: out of memory 1 | exit: TypeError: not an object 1 against InternalError: out of memory 1 | 4 | 4 | no | lowmem:4 | pooled:4 | js+python+ruby:4 | 20422 | divergences/js/js-exit-TypeError-not-an-object-1-InternalError-out-of-memory-1-fd3ff3a162b2 |
| js | exit | js:exit:SyntaxError: unexpected token in expression: X 1 &lt;> SyntaxError: stack overflow 1 | exit: SyntaxError: unexpected token in expression: X 1 against SyntaxError: stack overflow 1 | 3 | 3 | no | smallstack:3 | pooled:3 | js+php+python+ruby:1 js+python+ruby:2 | 20390 | divergences/js/js-exit-SyntaxError-unexpected-token-in-expression-X-1-SyntaxError-stack-overflo-c897325ce034 |
| js | exit | js:exit:InternalError: stack overflow 1 &lt;> ok 0 | exit: InternalError: stack overflow 1 against ok 0 | 1 | 1 | yes | smallstack:1 | pooled:1 | ruby:1 | 22393 | divergences/js/js-exit-InternalError-stack-overflow-1-ok-0-f35769fbdab8 |

Suppressed: engine_introspection 7, nondeterministic 257, slow_mode 10.

## Harness

Stage exceptions: 0.

Tasks lost to a dead or hung worker: 0. Queue: 500 programs, deepest generation 63. Runtime error classes seen: php 443, js 562, ruby 486.
