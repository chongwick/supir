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
    def method(self, v8):
        pass
        v10 = (v8 == None)
        if v10:
            pass
            v5 = [1, 2, 3]
            v8 = v5
        v13 = None
        *v13 = v8
        v15 = None
        *v15 = v13
        v18 = v15
        v19 = __assert(v18)
        v44 = list(v15)
        v20 = len(v44)
        v22 = __assert(v20, 3)
        v24 = v15[0]
        v26 = __assert(v24, 1)
        v28 = v15[1]
        v30 = __assert(v28, 2)
        v32 = v15[2]
        v34 = __assert(v32, 3)
        v35 = (v15 != v5)
        v36 = __assert(v35)
        v6 = 0
        v6 = (v6 + 1)
v39 = C_1()
v40 = v39.method()
v41 = v40
v43 = __assert(v6, 1)
