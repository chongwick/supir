def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
def g_45():
    pass
    v46 = None
    v46 = (v46 + 1)
    v50 = (yield)
    v47 = None
    v47 = (v47 + 1)
v5 = [2, 1, 3]
v6 = 0
class C_1:
    pass
    def method(self, v9=[]):
        pass
        v10 = None
        v10, = v9
        v13 = (v10 == None)
        if v13:
            pass
            v5 = [2, 1, 3]
            v10 = v5
        v16 = None
        *v16 = v10
        v19 = v16
        v20 = __assert(v19)
        v22 = v16[0]
        v24 = __assert(v22, 2)
        v26 = v16[1]
        v28 = __assert(v26, 1)
        v30 = v16[2]
        v32 = __assert(v30, 3)
        v35 = __assert(None, 3)
        v36 = (v16 != v5)
        v37 = __assert(v36)
        v6 = 0
        v6 = (v6 + 1)
v40 = C_1()
v41 = v40.method()
v42 = v41
class C_56:
    pass
    def _private_method(self, v58):
        pass
        v60 = (v58 == None)
        if v60:
            pass
            v58 = g_45()
        v63 = None
        *v63 = v58
        v65 = None
        v65, = v63
        v46 = 0
        v68 = __assert(v46, 1)
        v47 = 0
        v70 = __assert(v47, 1)
        v55 = 0
        v55 = (v55 + 1)
    def method(self):
        pass
        v74 = self
        v75 = v74._private_method
        return v75
v77 = C_56
v78 = v77()
v79 = v78.method()
v80 = v79
v44 = __assert(v6, v80)
