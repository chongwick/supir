def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v4 = [1, 2, 3]
v5 = 0
class C_6:
    pass
    def method(self, v8):
        pass
        v10 = (v8 == None)
        if v10:
            pass
            v4 = [1, 2, 3]
            v8 = v4
        v13 = None
        *v13 = v8
        v16 = v13
        v17 = __assert(v16)
        v42 = list(v13)
        v18 = len(v42)
        v20 = __assert(v18, 3)
        v22 = v13[0]
        v24 = __assert(v22, 1)
        v26 = v13[1]
        v28 = __assert(v26, 2)
        v30 = v13[2]
        v32 = __assert(v30, 3)
        v33 = (v13 != v4)
        v34 = __assert(v33)
        v5 = 0
        v5 = (v5 + 1)
v37 = C_6
v38 = v37()
v39 = v38.method()
v41 = __assert(v5, 1)
