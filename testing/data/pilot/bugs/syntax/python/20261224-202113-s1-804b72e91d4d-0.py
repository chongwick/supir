def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v2 = None
v3 = None
def g_1():
    global v2, v3
    pass
    v2 = (v2 + 1)
    v6 = (yield)
    v3 = (v3 + 1)
v2 = 0
v3 = 0
v11 = 0
class C_12:
    pass
    @staticmethod
    def _private_method(v14):
        pass
        v16 = (v14 == None)
        if v16:
            pass
            v14 = g_1()
        v19 = None
        *v19 = v14
        v21 = None
        v21, = v19
        v2 = 0
        v24 = __assert(v2, 1)
        v3 = 0
        v26 = __assert(v3, 1)
        v11 = 0
        v11 = (v11 + 1)
    @staticmethod
    def method():
        pass
        v30 = self
        v31 = v30._private_method
        return v31
v33 = C_12
v34 = v33.method()
v36 = __assert(v11, 1)
