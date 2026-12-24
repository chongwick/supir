import os

from testing.runners.registry import SandboxedRunner, succeeds

JIT_PROBE = ("import sys\n"
             "jit = getattr(sys, '_jit', None)\n"
             "sys.exit(0 if jit is not None and jit.is_available() else 1)")


class PythonRunner(SandboxedRunner):
    language = "python"
    extension = "py"
    binary_env_var = "SEQFUZZ_PYTHON"
    default_binary = "python3"
    flags_env_var = "SEQFUZZ_PYTHON_FLAGS"
    default_mode = "default"
    mode_names = ("default", "jit")
    benign_aborts = ("maximum recursion depth exceeded", "RecursionError", "MemoryError",
                     "Fatal Python error: Cannot recover from stack overflow",
                     "AddressSanitizer failed to allocate",
                     "AddressSanitizer: hard rss limit exhausted")

    @classmethod
    def modes(cls):
        if succeeds((cls.configured_binary(), "-c", JIT_PROBE)):
            return cls.mode_names
        return (cls.default_mode,)

    def environment(self):
        environment = super().environment()
        if self.mode == "jit":
            environment["PYTHON_JIT"] = "1"
        return environment

    def command(self, path):
        return [self.binary(), *self.extra_flags(), os.path.abspath(path)]

    def syntax_check(self, path):
        command = [self.binary(), *self.extra_flags(), "-m", "py_compile", os.path.abspath(path)]
        return self.execute(command, 30).status == "ok"
