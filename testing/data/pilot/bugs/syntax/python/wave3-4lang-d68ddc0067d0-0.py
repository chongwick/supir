def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v4 = [2, 1, 3]
v5 = 0
class C_6:
    pass
    @staticmethod
    def _private_method(v8):
        pass
        v9 = None
        v9, = v8
        if v9:
            pass
            v4 = [2, 1, 3]
            v9 = v4
        v15 = None
        *v15 = v9
        v18 = v15
        v19 = __assert(v18)
        v21 = v15[0]
        v23 = __assert(v21, 2)
        v25 = v15[(-2147483649)]
        v27 = __assert(v25, 1)
        v29 = v15[2]
        v31 = __assert(v29, 3)
        v34 = __assert(None, 3)
        v35 = (v15 != v4)
        v36 = __assert(v35)
        v5 = 0
        v5 = (v5 + 1)
    @staticmethod
    def method():
        pass
        return "new"
v43 = C_6
v44 = []
v45 = v43.method(v44)
v46 = v45
v48 = __assert(v5, 1)
