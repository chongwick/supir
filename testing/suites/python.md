# Python seed corpus

```
testing/docker/run.sh python3 -m testing.suites.python [--limit N] [--sources micropython] [--jobs N]
```

Output: `testing/data/seeds/python/<id>.py` and `testing/data/seeds/python/index.jsonl`.

Seeds are self-contained MicroPython test scripts that run to completion under CPython. Every candidate is run once in isolation and kept only when it exits zero, so the corpus favours programs that execute cleanly rather than framework test files.

Imports of a fixed allowlist of deterministic standard-library modules are kept: `array`, `binascii`, `collections`, `hashlib`, `heapq`, `io`, `itertools`, `json`, `math`, `re`, `struct`, `zlib`. The translation re-emits these `import` statements and the lift hoists them back to the top of the lifted Python, so seeds that rely on these modules run once lifted instead of failing with a NameError. A seed that imports anything outside the allowlist is still dropped as `uses_import`. With imports preserved the `extmod` and `io` subdirectories, which exercise the native extension modules, are included.

Subdirectories kept from `tests`: `basics`, `float`, `unicode`, `misc`, `stress`, `cpydiff`, `extmod`, `io`.

## Sources

| name | repository | revision | path | license | commit |
|---|---|---|---|---|---|
| micropython | https://github.com/micropython/micropython | v1.25.0 | `tests` | MIT | `f498a16c7db6d4b2de200b3e0856528dfe0613c3` |

## Last full run

| rule | micropython | total |
|---|---|---|
| seen | 914 | 914 |
| kept | 627 | 627 |
| too_large | 0 | 0 |
| not_utf8 | 0 | 0 |
| empty | 7 | 7 |
| uses_import | 114 | 114 |
| subprocess | 0 | 0 |
| os_system | 10 | 10 |
| shutil_write | 0 | 0 |
| open_write | 19 | 19 |
| vfs_mount | 5 | 5 |
| socket | 11 | 11 |
| network | 7 | 7 |
| asyncio | 30 | 30 |
| multiprocessing | 0 | 0 |
| threading | 0 | 0 |
| ctypes | 23 | 23 |
| signal | 0 | 0 |
| resource | 0 | 0 |
| dynamic_import | 2 | 2 |
| exec_eval | 27 | 27 |
| input | 0 | 0 |
| tempfile_write | 0 | 0 |
| sys_exit | 1 | 1 |
| gc_disable | 1 | 1 |
| faulthandler | 0 | 0 |
| syntax_error | 2 | 2 |
| check_timeout | 0 | 0 |
| run_error | 28 | 28 |
| run_timeout | 0 | 0 |
| duplicate | 0 | 0 |

Total seeds: 627
