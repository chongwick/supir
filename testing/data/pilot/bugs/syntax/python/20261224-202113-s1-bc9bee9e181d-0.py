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
    def method(self, v4):
        pass
        v5 = None
        *v5 = v4
        v7 = None
        v7 = v5["length"]
        v10 = __assert(v7, 3)
        v2 = 0
        v2 = (v2 + 1)
v13 = C_1()
v17 = [1, 2, 3]
v18 = v13.method(v17)
v19 = v18
v21 = __assert(v2, 1)
