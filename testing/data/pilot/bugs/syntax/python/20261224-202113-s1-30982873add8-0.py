def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v2 = "outer"
v3 = 0
class C_1:
    pass
    @staticmethod
    def _private_method(v5):
        pass
        v6 = None
        *v6 = v5
        v8 = None
        v9 = None
        v10 = None
        v11 = None
        v12 = None
        v8 = v6["0"]
        v9 = v6["1"]
        v10 = v6["2"]
        v11 = v6["3"]
        v12 = v6["length"]
        v15 = __assert(v8, 7)
        v17 = __assert(v9, 8)
        v19 = __assert(v10, 9)
        v21 = __assert(v11, None)
        v23 = __assert(v12, 3)
        v2 = "outer"
        v25 = __assert(v2, "outer")
        v3 = 0
        v3 = (v3 + 1)
    @staticmethod
    def method():
        pass
        v29 = self
        v30 = v29._private_method
        return v30
v35 = [7, 8, 9]
v36 = C_1.method(v35)
v38 = __assert(v3, 1)
