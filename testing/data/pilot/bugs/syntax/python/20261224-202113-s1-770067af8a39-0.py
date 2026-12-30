def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v5 = [1, 2, 3]
v6 = 0
class C_1:
    pass
    def _private_method(self, v8):
        pass
        v10 = (v8 == None)
        if v10:
            pass
            v5 = [1, 2, 3]
            v8 = v5
        v13 = None
        *v13 = v8
        v16 = v13
        v17 = __assert(v16)
        v45 = list(v13)
        v18 = len(v45)
        v20 = __assert(v18, 3)
        v22 = v13[0]
        v24 = __assert(v22, 1)
        v26 = v13[1]
        v28 = __assert(v26, 2)
        v30 = v13[2]
        v32 = __assert(v30, 3)
        v33 = (v13 != v5)
        v34 = __assert(v33)
        v6 = 0
        v6 = (v6 + 1)
    def method(self):
        pass
        v38 = self
        v39 = v38._private_method
        return v39
v41 = C_1()
v42 = v41.method()
v44 = __assert(v6, 1)
