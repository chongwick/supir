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
    def method(self, v14):
        pass
        v15 = None
        *v15 = v14
        v17 = None
        v17, = v15
        v2 = 0
        v20 = __assert(v2, 1)
        v3 = 0
        v22 = __assert(v3, 1)
        v11 = 0
        v11 = (v11 + 1)
v25 = C_12
v26 = v25()
v27 = g_1()
v28 = v26.method(v27)
v30 = __assert(v11, 1)
