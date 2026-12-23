# Campaign asan-1

Stopped: duration reached. 14293 tests from 9539 candidates, 28638 executions in 3603 s (3.97 tests/s). A test is one program lifted to one language and run in every mode of that language.

Options: `{"targets": ["php", "js", "ruby"], "arms": {"pooled": 1.0, "native": 1.0}, "modes": {"php": ["interp", "jit"], "js": ["default", "lowmem", "smallstack"], "ruby": ["interp"]}, "jobs": 3, "timeout": 5.0, "duration": 3600.0, "max_tests": null, "seed": 1, "queue_share": 0.5, "own_share": 0.0, "queue_size": 500, "queue_nodes": 800, "slow_ms": 1000.0, "interval": 30.0, "disk_limit_mb": 2048, "min_free_mb": 1024, "memory_limit_mb": 0.0, "corpus": "testing/data/ir", "pool_size": 400}`

Binaries: `{"php": {"binary": "/opt/seqfuzz/bin/php-asan", "flags": []}, "js": {"binary": "/opt/seqfuzz/bin/qjs-asan", "flags": []}, "ruby": {"binary": "/opt/seqfuzz/bin/ruby-asan", "flags": []}}`

## Pooled against native

| target | arm | tests | findings | /1000 | unique signatures | /1000 | divergences | /1000 | unique divergences | /1000 | survivors /1000 | % from queue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| php | pooled | 2377 | 4 | 1.68 | 4 | 1.68 | 1 | 0.42 | 1 | 0.42 | 446.78 | 50.02 |
| php | native | 2448 | 5 | 2.04 | 5 | 2.04 | 4 | 1.63 | 1 | 0.41 | 386.85 | 49.88 |
| js | pooled | 2377 | 0 | 0.0 | 0 | 0.0 | 3 | 1.26 | 1 | 0.42 | 647.03 | 50.02 |
| js | native | 2384 | 0 | 0.0 | 0 | 0.0 | 184 | 77.18 | 15 | 6.29 | 407.72 | 49.75 |
| ruby | pooled | 2377 | 1 | 0.42 | 1 | 0.42 | 0 | 0.0 | 0 | 0.0 | 542.28 | 50.02 |
| ruby | native | 2330 | 7 | 3.0 | 4 | 1.72 | 0 | 0.0 | 0 | 0.0 | 364.81 | 51.16 |

Unique signatures per 1,000 tests fall as a campaign gets longer, so compare arms only at similar test counts.

- crashes found only by pooled: 4, of which 3 do not occur in the unmutated ancestor seeds
- crashes found only by native: 8, of which 0 do not occur in the unmutated ancestor seeds
- divergences found only by pooled: 1, of which 1 do not occur in the unmutated ancestor seeds
- divergences found only by native: 15, of which 1 do not occur in the unmutated ancestor seeds

## Pooled arm by number of origin languages

| target | origins | tests | survivors /1000 | findings | divergences |
| --- | --- | --- | --- | --- | --- |
| php | 1 | 511 | 608.61 | 0 | 0 |
| php | 2 | 1128 | 475.18 | 4 | 1 |
| php | 3 | 738 | 291.33 | 0 | 0 |
| js | 1 | 511 | 796.48 | 0 | 1 |
| js | 2 | 1128 | 688.83 | 0 | 2 |
| js | 3 | 738 | 479.67 | 0 | 0 |
| ruby | 1 | 511 | 726.03 | 0 | 0 |
| ruby | 2 | 1128 | 577.13 | 1 | 0 |
| ruby | 3 | 738 | 361.79 | 0 | 0 |

## Run status by mode (% of syntax-valid tests)

| target | mode | runs | ok | error | timeout | crash | sanitizer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| php | interp | 4825 | 41.64 | 57.49 | 0.64 | 0.02 | 0.21 |
| php | jit | 4825 | 41.76 | 57.51 | 0.48 | 0.02 | 0.23 |
| js | default | 4760 | 52.73 | 46.39 | 0.88 | 0.0 | 0.0 |
| js | lowmem | 4760 | 52.35 | 47.02 | 0.63 | 0.0 | 0.0 |
| js | smallstack | 4760 | 52.75 | 46.39 | 0.86 | 0.0 | 0.0 |
| ruby | interp | 4707 | 45.44 | 52.31 | 2.06 | 0.06 | 0.13 |

Syntax-valid: php 100.0%, js 99.98%, ruby 100.0%.

## Findings

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| ruby | sanitizer | ruby:asan:heap-use-after-free | AddressSanitizer: heap-use-after-free | 3 | 3 | yes | interp:3 | native:3 | ruby:3 | 94 | crashes/ruby/ruby-asan-heap-use-after-free-9d41de81d60f |
| php | sanitizer | php:ubsan:tm2unixtime.c:signed integer overflow: -ADDR - N cannot be represented in type 'long long int':timelib_epoch_days_from_time\|timelib_update_ts\|php_date_isodate_set | ubsan: tm2unixtime.c: signed integer overflow: -9223372036854775808 - 1 cannot be represented in type 'long long int' in timelib_epoch_days_from_time | 2 | 2 | yes | interp:2 | native:1 pooled:1 | js+php:1 php:1 | 1870 | crashes/php/php-ubsan-tm2unixtime.c-signed-integer-overflow--ADDR---N-cannot-be-represented--9a3c5657e076 |
| ruby | sanitizer | ruby:asan:global-buffer-overflow:onig_jis_property_hash\|onig_jis_property\|property_name_to_ctype | AddressSanitizer: global-buffer-overflow in onig_jis_property_hash | 2 | 2 | yes | interp:2 | native:2 | ruby:2 | 5505 | crashes/ruby/ruby-asan-global-buffer-overflow-onig_jis_property_hash-onig_jis_property-proper-bdb68af7d824 |
| php | sanitizer | php:asan:SEGV:php_date_initialize\|zif_date_create_from_format\|ZEND_DO_FCALL_SPEC_RETVAL_USED_HANDLER | AddressSanitizer: SEGV in php_date_initialize | 1 | 1 | yes | interp:1 | native:1 | php:1 | 36 | crashes/php/php-asan-SEGV-php_date_initialize-zif_date_create_from_format-ZEND_DO_FCALL_SPEC-77d058a9aef7 |
| php | assertion | php:assert:php-asan: zend_hash.c:N: _zend_hash_str_add_or_update_i: Assertion `(zend_gc_refcount(&(ht)->gc) == N) \|\| ((ht)->u.flags & (N&lt;&lt;N))' failed. | php-asan: /tmp/build/Zend/zend_hash.c:999: _zend_hash_str_add_or_update_i: Assertion `(zend_gc_refcount(&(ht)->gc) == 1) \|\| ((ht)->u.flags & (1&lt;&lt;6))' failed. | 1 | 1 | yes | interp:1 | native:1 | php:1 | 733 | crashes/php/php-assert-php-asan-zend_hash.c-N-_zend_hash_str_add_or_update_i-Assertion-zend_-0abe0eff3d26 |
| php | sanitizer | php:asan:SEGV:kill\|zend_string_safe_falloc\|zend_string_finit | AddressSanitizer: SEGV in kill | 1 | 1 | yes | interp:1 | native:1 | php:1 | 870 | crashes/php/php-asan-SEGV-kill-zend_string_safe_falloc-zend_string_finit-4d2eee6e0d16 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:libc.so.6\|ruby_nonempty_memcpy\|io_buffer_resize_copy | [BUG] Segmentation fault at 0x0000ffffa7b53000 in libc.so.6 | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 2237 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-libc.so.6-ruby_nonempty_memcpy-io_buffer_res-2822c203cb00 |
| php | sanitizer | php:asan:heap-use-after-free:php_multisort_compare\|zend_sort_3\|zend_insert_sort | AddressSanitizer: heap-use-after-free in php_multisort_compare | 1 | 1 | yes | interp:1 | native:1 | php:1 | 3161 | crashes/php/php-asan-heap-use-after-free-php_multisort_compare-zend_sort_3-zend_insert_sort-9316f7f945d1 |
| php | sanitizer | php:ubsan:spl_iterators.c:signed integer overflow: ADDR + ADDR cannot be represented in type 'long int':spl_limit_it_seek\|zim_LimitIterator_rewind\|zend_call_function | ubsan: spl_iterators.c: signed integer overflow: 9223372036854775807 + 9223372036854775807 cannot be represented in type 'long int' in spl_limit_it_seek | 1 | 1 | yes | interp:1 | pooled:1 | php+ruby:1 | 3670 | crashes/php/php-ubsan-spl_iterators.c-signed-integer-overflow-ADDR-ADDR-cannot-be-represente-d595b2b2f0f5 |
| php | sanitizer | php:asan:heap-buffer-overflow:zend_build_cfg\|zend_jit_build_cfg\|zend_jit_setup_hot_trace_counters | AddressSanitizer: heap-buffer-overflow in zend_build_cfg | 1 | 1 | no | jit:1 | pooled:1 | js+ruby:1 | 4599 | crashes/php/php-asan-heap-buffer-overflow-zend_build_cfg-zend_jit_build_cfg-zend_jit_setup_h-06475581ed91 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR | [BUG] Segmentation fault at 0x0000ffffb11ab910 | 1 | 1 | no | interp:1 | pooled:1 | js+ruby:1 | 6595 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-2f70a85694d7 |
| php | sanitizer | php:asan:heap-use-after-free:php_pcre_pce_decref\|spl_dual_it_free_storage\|zend_objects_store_del | AddressSanitizer: heap-use-after-free in php_pcre_pce_decref | 1 | 1 | no | interp:1 | pooled:1 | js+ruby:1 | 6855 | crashes/php/php-asan-heap-use-after-free-php_pcre_pce_decref-spl_dual_it_free_storage-zend_o-fe6c00d87023 |
| ruby | sanitizer | ruby:asan:heap-use-after-free:ruby_nonempty_memcpy\|io_buffer_read_U8\|rb_io_buffer_get_value | AddressSanitizer: heap-use-after-free in ruby_nonempty_memcpy | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 12778 | crashes/ruby/ruby-asan-heap-use-after-free-ruby_nonempty_memcpy-io_buffer_read_U8-rb_io_buffe-a187c00d777f |

## Divergences

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| js | exit | js:exit:ReferenceError: x is not defined 1 &lt;> InternalError: out of memory 1 | exit: ReferenceError: x is not defined 1 against InternalError: out of memory 1 | 28 | 28 | yes | lowmem:28 | native:28 | js:28 | 8974 | divergences/js/js-exit-ReferenceError-x-is-not-defined-1-InternalError-out-of-memory-1-4248e862ecf1 |
| js | exit | js:exit:Error: bad value: N 1 &lt;> InternalError: out of memory 1 | exit: Error: bad value: N 1 against InternalError: out of memory 1 | 26 | 26 | yes | lowmem:26 | native:26 | js:26 | 8208 | divergences/js/js-exit-Error-bad-value-N-1-InternalError-out-of-memory-1-80beccbec9d3 |
| js | exit | js:exit:Error: false 1 &lt;> InternalError: out of memory 1 | exit: Error: false 1 against InternalError: out of memory 1 | 22 | 22 | yes | lowmem:22 | native:22 | js:22 | 9693 | divergences/js/js-exit-Error-false-1-InternalError-out-of-memory-1-edc487581c5e |
| js | exit | js:exit:Error 1 &lt;> InternalError: out of memory 1 | exit: Error 1 against InternalError: out of memory 1 | 19 | 19 | yes | lowmem:19 | native:19 | js:19 | 9661 | divergences/js/js-exit-Error-1-InternalError-out-of-memory-1-959fd24a90e5 |
| js | exit | js:exit:TypeError: cannot read property X of undefined 1 &lt;> InternalError: out of memory 1 | exit: TypeError: cannot read property X of undefined 1 against InternalError: out of memory 1 | 15 | 15 | yes | lowmem:15 | native:15 | js:15 | 10512 | divergences/js/js-exit-TypeError-cannot-read-property-X-of-undefined-1-InternalError-out-of-mem-ffbb92fd2a77 |
| js | exit | js:exit:TypeError: cannot convert bigint to number 1 &lt;> InternalError: out of memory 1 | exit: TypeError: cannot convert bigint to number 1 against InternalError: out of memory 1 | 13 | 13 | yes | lowmem:13 | native:13 | js:13 | 9722 | divergences/js/js-exit-TypeError-cannot-convert-bigint-to-number-1-InternalError-out-of-memory--801c218c73cb |
| js | exit | js:exit:ok 0 &lt;> InternalError: out of memory 1 | exit: ok 0 against InternalError: out of memory 1 | 12 | 12 | yes | lowmem:12 | native:9 pooled:3 | js:9 php+ruby:2 ruby:1 | 6202 | divergences/js/js-exit-ok-0-InternalError-out-of-memory-1-41082a2205ec |
| js | exit | js:exit:TypeError: cannot read property of undefined 1 &lt;> InternalError: out of memory 1 | exit: TypeError: cannot read property of undefined 1 against InternalError: out of memory 1 | 12 | 12 | yes | lowmem:12 | native:12 | js:12 | 10459 | divergences/js/js-exit-TypeError-cannot-read-property-of-undefined-1-InternalError-out-of-memor-076d2879a544 |
| js | timeout | js:timeout:timeout &lt;> InternalError: out of memory | timeout: timeout against InternalError: out of memory | 11 | 11 | no | lowmem:11 | native:11 | js:11 | 6478 | divergences/js/js-timeout-timeout-InternalError-out-of-memory-4bfb8bef9424 |
| js | exit | js:exit:Error: PlainDate.from(X): expected RangeError but got stop 1 &lt;> InternalError: out of memory 1 | exit: Error: PlainDate.from(X): expected RangeError but got stop 1 against InternalError: out of memory 1 | 8 | 8 | yes | lowmem:8 | native:8 | js:8 | 12069 | divergences/js/js-exit-Error-PlainDate.from-X-expected-RangeError-but-got-stop-1-InternalError--924da038112a |
| js | exit | js:exit:Error: x is not defined 1 &lt;> InternalError: out of memory 1 | exit: Error: x is not defined 1 against InternalError: out of memory 1 | 7 | 7 | yes | lowmem:7 | native:7 | js:7 | 11034 | divergences/js/js-exit-Error-x-is-not-defined-1-InternalError-out-of-memory-1-5e0dc94112e5 |
| js | exit | js:exit:TypeError: x is not iterable 1 &lt;> InternalError: out of memory 1 | exit: TypeError: x is not iterable 1 against InternalError: out of memory 1 | 6 | 6 | yes | lowmem:6 | native:6 | js:6 | 12595 | divergences/js/js-exit-TypeError-x-is-not-iterable-1-InternalError-out-of-memory-1-bc6e68a66c5e |
| php | stdout | php:stdout:string(N) X &lt;> string(N) X seed db8143566794a4ed | stdout: 'string(14) "615c6bf000bebe"' against 'string(14) "615c6bf0007866"' | 4 | 4 | yes | jit:4 | native:4 | php:4 | 10343 | divergences/php/php-stdout-string-N-X-string-N-X-seed-db8143566794a4ed-6f39410f565f |
| js | exit | js:exit:TypeError: not a function 1 &lt;> InternalError: out of memory 1 | exit: TypeError: not a function 1 against InternalError: out of memory 1 | 4 | 4 | yes | lowmem:4 | native:4 | js:4 | 12451 | divergences/js/js-exit-TypeError-not-a-function-1-InternalError-out-of-memory-1-00e570f80c6a |
| js | exit | js:exit:Error: N 1 &lt;> InternalError: out of memory 1 | exit: Error: N 1 against InternalError: out of memory 1 | 2 | 2 | yes | lowmem:2 | native:2 | js:2 | 12410 | divergences/js/js-exit-Error-N-1-InternalError-out-of-memory-1-49da8fcd0b48 |
| js | exit | js:exit:TypeError: cannot read property X of null 1 &lt;> InternalError: out of memory 1 | exit: TypeError: cannot read property X of null 1 against InternalError: out of memory 1 | 2 | 2 | yes | lowmem:2 | native:2 | js:2 | 13958 | divergences/js/js-exit-TypeError-cannot-read-property-X-of-null-1-InternalError-out-of-memory-1-8a73ed58e847 |
| php | crash | php:crash:timeout &lt;> php:asan:heap-buffer-overflow:zend_build_cfg\|zend_jit_build_cfg\|zend_jit_setup_hot_trace_counters | crash: timeout against php:asan:heap-buffer-overflow:zend_build_cfg\|zend_jit_build_cfg\|zend_jit_setup_hot_trace_counters | 1 | 1 | no | jit:1 | pooled:1 | js+ruby:1 | 4599 | divergences/php/php-crash-timeout-php-asan-heap-buffer-overflow-zend_build_cfg-zend_jit_build_cf-88c9432c2d38 |

Suppressed: engine_introspection 23, nondeterministic 83, slow_mode 10, stack_exhaustion 1.

## Harness

Stage exceptions: 0.

Tasks lost to a dead or hung worker: 0. Queue: 500 programs, deepest generation 34. Runtime error classes seen: php 253, js 336, ruby 293.
