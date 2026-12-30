def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v2 = None
v3 = 9007199254740991
def g_1():
    global v2, v3
    pass
    v4 = None
    v5 = v3
    v6 = v5
    v7 = None
    *v7 = v6
    v10 = (yield)
    v9 = {}
    v9[v10] = v7
    v4 = v6
    v2 = (v2 + 1)
    v15 = __assert(v4, v5)
v16 = 0
v204 = (v16 != v16)
if v204:
    pass
    v208 = {}
    raise v208
v2 = 0
v3 = {}
def __cl_20():
    global v16
    pass
    v16 = (v16 + 1)
    v24 = {}
    raise v24
v20 = __cl_20
v26 = {"return": v20}
v27 = None
def __cl_30():
    global v26
    pass
    return v26
v30 = __cl_30
v29 = None
v148 = 0
v148[v29] = v30
v27 = g_1()
v34 = v27
try:
    pass
    def __cl_36():
        global v27
        pass
        v37 = v27
    v36 = __cl_36
    v38 = v36()
except Exception:
    pass
    try:
        pass
        def __cl_79():
            global v27
            pass
            v80 = v27
        v79 = __cl_79
        v81 = v79()
    except Exception:
        pass
v42 = __assert(v16, 1)
v44 = __assert(v2, 0)
