def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v2 = 0
class C_1:
    pass
    @staticmethod
    def _private_method(v8=[3, 4, 5]):
        pass
        v9 = None
        *v9 = v8
        v11 = None
        v12 = None
        v13 = None
        v11, v12, v13 = v9
        v16 = __assert(v11, 3)
        v18 = __assert(v12, 4)
        v20 = __assert(v13, 5)
        v2 = 0
        v2 = (v2 + 1)
    @staticmethod
    def method():
        pass
        v24 = self
        v25 = v24._private_method
        return v25
v27 = C_1.method()
v29 = __assert(v2, 1)
