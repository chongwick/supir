def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v4 = [2, 1, 3]
v5 = 0
v6 = 0
class C_7:
    pass
    @staticmethod
    def _private_method(v9):
        pass
        v10 = None
        v10, = v9
        v13 = (v10 == None)
        if v13:
            pass
            def __cl_15():
                pass
                v5 = 0
                v5 = (v5 + 1)
            v15 = __cl_15
            v10 = v15()
        v19 = None
        *v19 = v10
        v22 = v19
        v23 = __assert(v22)
        v25 = v19[0]
        v27 = __assert(v25, 2)
        v29 = v19[1]
        v31 = __assert(v29, 1)
        v33 = v19[2]
        v35 = __assert(v33, 3)
        v54 = list(v19)
        v36 = len(v54)
        v38 = __assert(v36, 3)
        v4 = [2, 1, 3]
        v39 = (v19 != v4)
        v40 = __assert(v39)
        v5 = 0
        v42 = __assert(v5, 0)
        v6 = 0
        v6 = (v6 + 1)
    @staticmethod
    def method():
        pass
        v46 = self
        v47 = v46._private_method
        return v47
v49 = C_7
v50 = [v4]
v51 = v49.method(v50)
v53 = __assert(v6, 1)
