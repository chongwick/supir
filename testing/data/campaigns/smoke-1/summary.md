# Campaign smoke-1

Stopped: duration reached. 22325 tests from 14917 candidates, 52149 executions in 930 s (24.0 tests/s). A test is one program lifted to one language and run in every mode of that language.

Options: `{"targets": ["php", "js", "ruby"], "arms": {"pooled": 1.0, "native": 1.0}, "modes": {"php": ["interp", "jit"], "js": ["default", "jit", "interp"], "ruby": ["interp", "jit"]}, "jobs": 11, "timeout": 5.0, "duration": 900.0, "max_tests": null, "seed": 0, "queue_share": 0.5, "own_share": 0.0, "queue_size": 500, "queue_nodes": 800, "slow_ms": 1000.0, "interval": 30.0, "disk_limit_mb": 2048, "min_free_mb": 1024, "memory_limit_mb": 1536, "corpus": "/corpus/ir", "pool_size": 400}`

Binaries: `{"php": {"binary": "/usr/bin/php", "flags": []}, "js": {"binary": "/usr/local/bin/node", "flags": []}, "ruby": {"binary": "/usr/local/bin/ruby", "flags": []}}`

## Pooled against native

| target | arm | tests | findings | /1000 | unique signatures | /1000 | divergences | /1000 | unique divergences | /1000 | survivors /1000 | % from queue |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| php | pooled | 3704 | 1 | 0.27 | 1 | 0.27 | 0 | 0.0 | 0 | 0.0 | 421.71 | 49.76 |
| php | native | 3711 | 3 | 0.81 | 2 | 0.54 | 96 | 25.87 | 15 | 4.04 | 486.39 | 39.32 |
| js | pooled | 3704 | 2 | 0.54 | 1 | 0.27 | 0 | 0.0 | 0 | 0.0 | 567.22 | 49.76 |
| js | native | 3795 | 9 | 2.37 | 8 | 2.11 | 1 | 0.26 | 1 | 0.26 | 452.96 | 45.93 |
| ruby | pooled | 3704 | 3 | 0.81 | 3 | 0.81 | 0 | 0.0 | 0 | 0.0 | 503.24 | 49.76 |
| ruby | native | 3707 | 10 | 2.7 | 9 | 2.43 | 3 | 0.81 | 1 | 0.27 | 317.51 | 50.82 |

Unique signatures per 1,000 tests fall as a campaign gets longer, so compare arms only at similar test counts.

- crashes found only by pooled: 3, of which 2 do not occur in the unmutated ancestor seeds
- crashes found only by native: 17, of which 6 do not occur in the unmutated ancestor seeds
- divergences found only by pooled: 0, of which 0 do not occur in the unmutated ancestor seeds
- divergences found only by native: 17, of which 8 do not occur in the unmutated ancestor seeds

## Pooled arm by number of origin languages

| target | origins | tests | survivors /1000 | findings | divergences |
| --- | --- | --- | --- | --- | --- |
| php | 1 | 785 | 614.01 | 0 | 0 |
| php | 2 | 1768 | 454.19 | 0 | 0 |
| php | 3 | 1151 | 240.66 | 1 | 0 |
| js | 1 | 785 | 750.32 | 0 | 0 |
| js | 2 | 1768 | 604.64 | 0 | 0 |
| js | 3 | 1151 | 384.88 | 2 | 0 |
| ruby | 1 | 785 | 686.62 | 2 | 0 |
| ruby | 2 | 1768 | 535.63 | 1 | 0 |
| ruby | 3 | 1151 | 328.41 | 0 | 0 |

## Run status by mode (% of syntax-valid tests)

| target | mode | runs | ok | error | timeout | crash | sanitizer |
| --- | --- | --- | --- | --- | --- | --- | --- |
| php | interp | 7415 | 45.41 | 54.3 | 0.13 | 0.16 | 0.0 |
| php | jit | 7415 | 45.39 | 54.3 | 0.15 | 0.16 | 0.0 |
| js | default | 7499 | 51.05 | 48.62 | 0.33 | 0.0 | 0.0 |
| js | jit | 7499 | 50.94 | 48.62 | 0.29 | 0.15 | 0.0 |
| js | interp | 7499 | 50.94 | 48.65 | 0.41 | 0.0 | 0.0 |
| ruby | interp | 7411 | 41.03 | 57.81 | 1.0 | 0.16 | 0.0 |
| ruby | jit | 7411 | 41.01 | 57.87 | 0.97 | 0.15 | 0.0 |

Syntax-valid: php 100.0%, js 100.0%, ruby 100.0%.

## Findings

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| js | assertion | js:v8:Check failed: vN_flags.fuzzing.:v8::internal::Runtime_PrepareFunctionForOptimization | Check failed: v8_flags.fuzzing in v8::internal::Runtime_PrepareFunctionForOptimization | 4 | 4 | yes | jit:4 | native:2 pooled:2 | js:2 js+php+ruby:2 | 2130 | crashes/js/js-v8-Check-failed-vN_flags.fuzzing.-v8-internal-Runtime_PrepareFunctionForOptim-94a194b5b071 |
| php | crash | php:SIGSEGV:native:concat_function\|php8.2+0x35bb48\|execute_ex | killed by SIGSEGV in concat_function | 2 | 2 | yes | interp:2 | native:2 | php:2 | 2802 | crashes/php/php-SIGSEGV-native-concat_function-php8.2-0x35bb48-execute_ex-0bdc31247d08 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:RB_FL_TEST_RAW\|RB_FL_ANY_RAW\|rb_array_len | [BUG] Segmentation fault at 0x0000000000000001 in RB_FL_TEST_RAW | 2 | 2 | yes | interp:2 | native:2 | ruby:2 | 3223 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-RB_FL_TEST_RAW-RB_FL_ANY_RAW-rb_array_len-ad9b46c2a2ea |
| php | crash | php:SIGSEGV:native:mbfl_convert_filter_delete\|mime_header_decoder_delete\|mime_header_decoder_new | killed by SIGSEGV in mbfl_convert_filter_delete | 2 | 2 | yes | interp:2 | native:1 pooled:1 | js+php+ruby:1 php:1 | 15214 | crashes/php/php-SIGSEGV-native-mbfl_convert_filter_delete-mime_header_decoder_delete-mime_he-9cb901333312 |
| ruby | crash | ruby:SIGABRT:7fdeccd75cde:shape:9be00fb7a46e | killed by SIGABRT | 1 | 0 | no | jit:1 | native:1 | ruby:1 | 270 | crashes/ruby/ruby-SIGABRT-7fdeccd75cde-shape-9be00fb7a46e-861777079594 |
| ruby | crash | ruby:SIGABRT:native:ruby_sized_xfree | killed by SIGABRT in ruby_sized_xfree | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 2053 | crashes/ruby/ruby-SIGABRT-native-ruby_sized_xfree-2df203fd8b12 |
| ruby | crash | ruby:SIGABRT:native:ruby_sized_xfree\|vm_exec_core | killed by SIGABRT in ruby_sized_xfree | 1 | 1 | no | jit:1 | native:1 | ruby:1 | 2053 | crashes/ruby/ruby-SIGABRT-native-ruby_sized_xfree-vm_exec_core-3bf52a283219 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:rb_native_mutex_lock\|ractor_send_basket\|ractor_send | [BUG] Segmentation fault at 0x0000000000000038 in rb_native_mutex_lock | 1 | 0 | no | interp:1 | native:1 | ruby:1 | 2541 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-rb_native_mutex_lock-ractor_send_basket-ract-7432ce116b27 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:objspace_malloc_size\|rb_gc_impl_realloc\|handle_malloc_failure | [BUG] Segmentation fault at 0x007923234276c1fd in objspace_malloc_size | 1 | 1 | yes | interp:1 | pooled:1 | ruby:1 | 4526 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-objspace_malloc_size-rb_gc_impl_realloc-hand-320a1590428d |
| js | assertion | js:v8:Check failed: vN_flags.fuzzing.:v8::internal::Runtime_OptimizeFunctionOnNextCall | Check failed: v8_flags.fuzzing in v8::internal::Runtime_OptimizeFunctionOnNextCall | 1 | 1 | no | jit:1 | native:1 | js:1 | 5900 | crashes/js/js-v8-Check-failed-vN_flags.fuzzing.-v8-internal-Runtime_OptimizeFunctionOnNextC-d6ad3b9b112e |
| js | internal_error | js:v8:unreachable code:v8::internal::ScannerStream::For\|v8::internal::parsing::ParseProgram\|v8::internal::Compiler::GetSharedFunctionInfoForScript | unreachable code in v8::internal::ScannerStream::For | 1 | 1 | no | jit:1 | native:1 | js:1 | 6329 | crashes/js/js-v8-unreachable-code-v8-internal-ScannerStream-For-v8-internal-parsing-ParsePr-7056162fab0d |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:memory_or\|io_buffer_or\|vm_call_cfunc_with_frame_ | [BUG] Segmentation fault at 0x0000ffffbea11000 in memory_or | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 8186 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-memory_or-io_buffer_or-vm_call_cfunc_with_fr-c20e963b2f2a |
| js | crash | js:SIGSEGV:native:_ZN2v88internal6String11SlowFlattenEPNS0_7IsolateENS0_6HandleINS0_10ConsStringEEENS0_14AllocationTypeE\|_ZN2v88internal21Runtime_FlattenStringEiPmPNS0_7IsolateE\|Builtins_CEntry_Return1_ArgvInRegister_NoBuiltinExit | killed by SIGSEGV in _ZN2v88internal6String11SlowFlattenEPNS0_7IsolateENS0_6HandleINS0_10ConsStringEEENS0_14AllocationTypeE | 1 | 1 | no | jit:1 | native:1 | js:1 | 8321 | crashes/js/js-SIGSEGV-native-_ZN2v88internal6String11SlowFlattenEPNS0_7IsolateENS0_6HandleI-5713c2a1abbd |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:RB_BUILTIN_TYPE\|RB_IMMEDIATE_P\|rbimpl_RB_TYPE_P_fastpath | [BUG] Segmentation fault at 0x001effff892f1f98 in RB_BUILTIN_TYPE | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 12516 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-RB_BUILTIN_TYPE-RB_IMMEDIATE_P-rbimpl_RB_TYP-125e95680e53 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR | [BUG] Segmentation fault at 0x00795f6469640000 | 1 | 1 | no | interp:1 | pooled:1 | js+ruby:1 | 12627 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-2f70a85694d7 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:RVALUE_MARKED\|gc_mark_set\|gc_mark | [BUG] Segmentation fault at 0x00000000000001b0 in RVALUE_MARKED | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 13468 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-RVALUE_MARKED-gc_mark_set-gc_mark-82307fd8f845 |
| js | assertion | js:v8:Check failed: vN_flags.fuzzing.:v8::internal::Runtime_NeverOptimizeFunction | Check failed: v8_flags.fuzzing in v8::internal::Runtime_NeverOptimizeFunction | 1 | 1 | yes | jit:1 | native:1 | js:1 | 14942 | crashes/js/js-v8-Check-failed-vN_flags.fuzzing.-v8-internal-Runtime_NeverOptimizeFunction-1487881a8b31 |
| js | assertion | js:v8:Check failed: current_key != *desc->GetKey().:v8::internal::DescriptorArray::CheckNameCollisionDuringInsertion\|v8::internal::Map::ShareDescriptor\|v8::internal::Map::CopyWithField | Check failed: current_key != *desc->GetKey() in v8::internal::DescriptorArray::CheckNameCollisionDuringInsertion | 1 | 1 | yes | jit:1 | native:1 | js:1 | 18088 | crashes/js/js-v8-Check-failed-current_key-desc--GetKey-.-v8-internal-DescriptorArray-CheckN-0785afe9ae10 |
| ruby | crash | ruby:SIGABRT:20859f7b2990:shape:2525d1f1eec3 | killed by SIGABRT | 1 | 1 | no | interp:1 | pooled:1 | js:1 | 18129 | crashes/ruby/ruby-SIGABRT-20859f7b2990-shape-2525d1f1eec3-b7d7f92e25d6 |
| ruby | crash | ruby:bug:Segmentation fault at ADDR:onigenc_with_ascii_strnicmp\|onigenc_minimum_property_name_to_ctype\|fetch_char_property_to_ctype | [BUG] Segmentation fault at 0x0000ffff14ebccba in onigenc_with_ascii_strnicmp | 1 | 1 | yes | interp:1 | native:1 | ruby:1 | 18426 | crashes/ruby/ruby-bug-Segmentation-fault-at-ADDR-onigenc_with_ascii_strnicmp-onigenc_minimum_-ace6e187282d |
| js | crash | js:SIGSEGV:native:_ZN2v88internal13HeapAllocator33AllocateRawWithLightRetrySlowPathEiNS0_14AllocationTypeENS0_16AllocationOriginENS0_19AllocationAlignmentE\|_ZN2v88internal13HeapAllocator34AllocateRawWithRetryOrFailSlowPathEiNS0_14AllocationTypeENS0_16AllocationOriginENS0_19AllocationAlignmentE\|_ZN2v88internal7Factory11AllocateRawEiNS0_14AllocationTypeENS0_19AllocationAlignmentE | killed by SIGSEGV in _ZN2v88internal13HeapAllocator33AllocateRawWithLightRetrySlowPathEiNS0_14AllocationTypeENS0_16AllocationOriginENS0_19AllocationAlignmentE | 1 | 1 | yes | jit:1 | native:1 | js:1 | 18924 | crashes/js/js-SIGSEGV-native-_ZN2v88internal13HeapAllocator33AllocateRawWithLightRetrySlowP-693eb44d55a6 |
| js | crash | js:SIGSEGV:native:_ZN2v88internal19RootScavengeVisitor16VisitRootPointerENS0_4RootEPKcNS0_14FullObjectSlotE\|_ZN2v88internal12_GLOBAL__N_115VisitSpillSlotsEPNS0_7IsolateEPNS0_11RootVisitorENS0_14FullObjectSlotENS_4base6VectorIKhEE.constprop.0\|_ZNK2v88internal11CommonFrame29IterateTurbofanOptimizedFrameEPNS0_11RootVisitorE | killed by SIGSEGV in _ZN2v88internal19RootScavengeVisitor16VisitRootPointerENS0_4RootEPKcNS0_14FullObjectSlotE | 1 | 1 | yes | jit:1 | native:1 | js:1 | 22325 | crashes/js/js-SIGSEGV-native-_ZN2v88internal19RootScavengeVisitor16VisitRootPointerENS0_4Ro-e9f381444298 |

## Divergences

| target | kind | signature | summary | count | reproduced | in seed | modes | arms | origins | first at test | directory |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| php | exit | php:exit:TypeError: Cannot increment array 255 &lt;> Error: Call to undefined function 255 | exit: TypeError: Cannot increment array 255 against Error: Call to undefined function 255 | 8 | 8 | no | jit:8 | native:8 | php:8 | 4511 | divergences/php/php-exit-TypeError-Cannot-increment-array-255-Error-Call-to-undefined-function-2-ede99057c8a7 |
| php | exit | php:exit:TypeError: Cannot increment Generator 255 &lt;> TypeError: Unsupported operand types 255 | exit: TypeError: Cannot increment Generator 255 against TypeError: Unsupported operand types 255 | 8 | 8 | no | jit:8 | native:8 | php:8 | 5341 | divergences/php/php-exit-TypeError-Cannot-increment-Generator-255-TypeError-Unsupported-operand--bb541d25f574 |
| php | stdout | php:stdout:Warning: Undefined array key X in SCRIPT on line N &lt;> Fatal error: Uncaught TypeError: Unsupported operand types: string - int in SCRIPT | stdout: 'Warning: Undefined array key "jit" in SCRIPT on line 161' against 'Fatal error: Uncaught TypeError: Unsupported operand types: string - int in SCRIPT' | 8 | 8 | yes | jit:8 | native:8 | php:8 | 5414 | divergences/php/php-stdout-Warning-Undefined-array-key-X-in-SCRIPT-on-line-N-Fatal-error-Uncaugh-47b446a603e8 |
| php | stdout | php:stdout:Warning: Undefined array key X in SCRIPT on line N &lt;> Fatal error: Uncaught TypeError: Unsupported operand types: int >> string in SCRIPT | stdout: 'Warning: Undefined array key "jit" in SCRIPT on line 153' against 'Fatal error: Uncaught TypeError: Unsupported operand types: int >> string in SCRIPT' | 8 | 8 | yes | jit:8 | native:8 | php:8 | 5710 | divergences/php/php-stdout-Warning-Undefined-array-key-X-in-SCRIPT-on-line-N-Fatal-error-Uncaugh-df3e69cc11bb |
| php | exit | php:exit:Error: Call to a member function on null 255 &lt;> TypeError: Unsupported operand types 255 | exit: Error: Call to a member function on null 255 against TypeError: Unsupported operand types 255 | 8 | 8 | no | jit:8 | native:8 | php:8 | 5970 | divergences/php/php-exit-Error-Call-to-a-member-function-on-null-255-TypeError-Unsupported-opera-3694ef95b048 |
| php | stdout | php:stdout:Warning: Undefined array key X in SCRIPT on line N &lt;> Fatal error: Uncaught Error: Value of type float is not callable in SCRIPT | stdout: 'Warning: Undefined array key "jit" in SCRIPT on line 153' against 'Fatal error: Uncaught Error: Value of type float is not callable in SCRIPT' | 7 | 7 | yes | jit:7 | native:7 | php:7 | 320 | divergences/php/php-stdout-Warning-Undefined-array-key-X-in-SCRIPT-on-line-N-Fatal-error-Uncaugh-8611edb58dbd |
| php | stdout | php:stdout:Warning: Undefined array key X in SCRIPT on line N &lt;> Fatal error: Uncaught TypeError: Unsupported operand types: string + array in SCRIPT | stdout: 'Warning: Undefined array key "jit" in SCRIPT on line 153' against 'Fatal error: Uncaught TypeError: Unsupported operand types: string + array in SCRIPT' | 7 | 7 | yes | jit:7 | native:7 | php:7 | 4000 | divergences/php/php-stdout-Warning-Undefined-array-key-X-in-SCRIPT-on-line-N-Fatal-error-Uncaugh-0fb108509933 |
| php | exit | php:exit:Error: Call to a member function on null 255 &lt;> Error: Value of type float is not callable 255 | exit: Error: Call to a member function on null 255 against Error: Value of type float is not callable 255 | 7 | 7 | no | jit:7 | native:7 | php:7 | 6347 | divergences/php/php-exit-Error-Call-to-a-member-function-on-null-255-Error-Value-of-type-float-i-2995e1c2ce77 |
| php | stdout | php:stdout:string(N) X interned &lt;> string(N) X refcount(N) | stdout: 'string(6) "father" interned' against 'string(6) "father" refcount(2)' | 7 | 7 | no | jit:7 | native:7 | php:7 | 13003 | divergences/php/php-stdout-string-N-X-interned-string-N-X-refcount-N-e3f2c61a39fd |
| php | exit | php:exit:ReflectionException: Class X does not exist 255 &lt;> Error: Value of type float is not callable 255 | exit: ReflectionException: Class X does not exist 255 against Error: Value of type float is not callable 255 | 5 | 5 | no | jit:5 | native:5 | php:5 | 1750 | divergences/php/php-exit-ReflectionException-Class-X-does-not-exist-255-Error-Value-of-type-floa-edde25619720 |
| php | exit | php:exit:Error: Value of type int is not callable 255 &lt;> Error: Value of type float is not callable 255 | exit: Error: Value of type int is not callable 255 against Error: Value of type float is not callable 255 | 5 | 5 | no | jit:5 | native:5 | php:5 | 3807 | divergences/php/php-exit-Error-Value-of-type-int-is-not-callable-255-Error-Value-of-type-float-i-19f03e97b6c2 |
| php | stdout | php:stdout:Warning: Undefined array key X in SCRIPT on line N &lt;> Fatal error: Uncaught TypeError: Unsupported operand types: int + MySplObjectStorage in SCRIPT | stdout: 'Warning: Undefined array key "jit" in SCRIPT on line 154' against 'Fatal error: Uncaught TypeError: Unsupported operand types: int + MySplObjectStorage in SCRIPT' | 5 | 5 | yes | jit:5 | native:5 | php:5 | 4889 | divergences/php/php-stdout-Warning-Undefined-array-key-X-in-SCRIPT-on-line-N-Fatal-error-Uncaugh-52cfff76a0c4 |
| php | stdout | php:stdout:Warning: Undefined array key X in SCRIPT on line N &lt;> Fatal error: Uncaught Error: Call to a member function getMessage() on null in SCRIPT | stdout: 'Warning: Undefined array key "jit" in SCRIPT on line 161' against 'Fatal error: Uncaught Error: Call to a member function getMessage() on null in SCRIPT' | 5 | 5 | yes | jit:5 | native:5 | php:5 | 5221 | divergences/php/php-stdout-Warning-Undefined-array-key-X-in-SCRIPT-on-line-N-Fatal-error-Uncaugh-c9967a79d0a5 |
| php | stdout | php:stdout:Warning: Undefined array key X in SCRIPT on line N &lt;> Fatal error: Uncaught TypeError: Unsupported operand types: float + array in SCRIPT | stdout: 'Warning: Undefined array key "jit" in SCRIPT on line 153' against 'Fatal error: Uncaught TypeError: Unsupported operand types: float + array in SCRIPT' | 4 | 4 | yes | jit:4 | native:4 | php:4 | 3709 | divergences/php/php-stdout-Warning-Undefined-array-key-X-in-SCRIPT-on-line-N-Fatal-error-Uncaugh-8c861c3c4fc3 |
| php | exit | php:exit:TypeError: Cannot increment array 255 &lt;> TypeError: Unsupported operand types 255 | exit: TypeError: Cannot increment array 255 against TypeError: Unsupported operand types 255 | 4 | 4 | no | jit:4 | native:4 | php:4 | 4097 | divergences/php/php-exit-TypeError-Cannot-increment-array-255-TypeError-Unsupported-operand-type-2cc11fcec99f |
| ruby | exit | ruby:exit:ok 0 &lt;> NoMethodError: undefined method 1 | exit: ok 0 against NoMethodError: undefined method 1 | 3 | 3 | yes | jit:3 | native:3 | ruby:3 | 16612 | divergences/ruby/ruby-exit-ok-0-NoMethodError-undefined-method-1-e1b7463acb80 |
| js | crash | js:crash:ok &lt;> js:v8:Check failed: current_key != *desc->GetKey().:v8::internal::DescriptorArray::CheckNameCollisionDuringInsertion\|v8::internal::Map::ShareDescriptor\|v8::internal::Map::CopyWithField | crash: ok against js:v8:Check failed: current_key != *desc->GetKey().:v8::internal::DescriptorArray::CheckNameCollisionDuringInsertion\|v8::internal::Map::ShareDescriptor\|v8::internal::Map::CopyWithField | 1 | 1 | yes | jit:1 | native:1 | js:1 | 18088 | divergences/js/js-crash-ok-js-v8-Check-failed-current_key-desc--GetKey-.-v8-internal-Descriptor-7fda7a715339 |

Suppressed: engine_introspection 60, nondeterministic 122, resource_limit 6, slow_mode 19, stack_exhaustion 19, unrepeatable 5.

## Harness

Stage exceptions: 0.

Tasks lost to a dead or hung worker: 0. Queue: 500 programs, deepest generation 31. Runtime error classes seen: php 455, js 609, ruby 443.
