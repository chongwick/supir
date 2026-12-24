# Python seed corpus

```
testing/docker/run.sh python3 -m testing.suites.python [--limit N] [--sources micropython] [--jobs N]
```

Output: `testing/data/seeds/python/<id>.py` and `testing/data/seeds/python/index.jsonl`.

Seeds are self-contained MicroPython test scripts that run to completion under CPython. Every candidate is run once in isolation and kept only when it exits zero, so the corpus favours programs that execute cleanly rather than framework test files.

Files that use `import` are dropped: the lift from SeqIR back to Python does not re-emit module imports, so a seed that relies on `sys`, `array`, `re` or any other imported module fails at run time with a NameError once lifted. Restricting the seeds to import-free programs keeps the lifted run-ok rate in the same range as the other languages. When the lift preserves imports, this filter can be relaxed and the `extmod` and `io` subdirectories re-added.

Subdirectories kept from `tests`: `basics`, `float`, `unicode`, `misc`, `stress`, `cpydiff`.

## Sources

| name | repository | revision | path | license | commit |
|---|---|---|---|---|---|
| micropython | https://github.com/micropython/micropython | v1.25.0 | `tests` | MIT | `f498a16c7db6d4b2de200b3e0856528dfe0613c3` |

## Last full run

| rule | micropython | total |
|---|---|---|
| seen | 711 | 711 |
| kept | 526 | 526 |
| too_large | 0 | 0 |
| not_utf8 | 0 | 0 |
| empty | 7 | 7 |
| uses_import | 127 | 127 |
| subprocess | 0 | 0 |
| os_system | 0 | 0 |
| shutil_write | 0 | 0 |
| open_write | 0 | 0 |
| vfs_mount | 0 | 0 |
| socket | 0 | 0 |
| network | 1 | 1 |
| asyncio | 0 | 0 |
| multiprocessing | 0 | 0 |
| threading | 0 | 0 |
| ctypes | 2 | 2 |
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
| run_error | 15 | 15 |
| run_timeout | 0 | 0 |
| duplicate | 0 | 0 |

Total seeds: 526
