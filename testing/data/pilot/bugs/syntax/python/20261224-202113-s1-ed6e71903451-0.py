def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v1 = 0
class C_2:
    pass
    def _private_method(self, v8=[1, 2, 3]):
        pass
        v9 = None
        *v9 = v8
        v11 = None
        v11 = v9["length"]
        v14 = __assert(v11, 3)
        v1 = 0
        v1 = (v1 + 1)
    def method(self):
        pass
        v18 = self
        v19 = v18._private_method
        return v19
v21 = C_2
v22 = v21()
v23 = v22.method()
v25 = __assert(v1, 1)
