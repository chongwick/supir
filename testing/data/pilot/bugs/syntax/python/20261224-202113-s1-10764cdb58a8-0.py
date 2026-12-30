def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v3 = None
v4 = None
def g_1():
    global v3, v4
    pass
    v3 = (v3 + 1)
    v7 = (yield)
    v4 = (v4 + 1)
v3 = 0
v4 = 0
v12 = 0
class C_2:
    pass
    @staticmethod
    def _private_method(v14):
        pass
        v15 = None
        *v15 = v14
        v17 = None
        v17, = v15
        v3 = 0
        v20 = __assert(v3, 1)
        v4 = 0
        v22 = __assert(v4, 1)
        v12 = 0
        v12 = (v12 + 1)
    @staticmethod
    def method():
        pass
        v26 = self
        v27 = v26._private_method
        return v27
v29 = g_1()
v30 = C_2.method(v29)
v31 = v30
v33 = __assert(v12, 1)
