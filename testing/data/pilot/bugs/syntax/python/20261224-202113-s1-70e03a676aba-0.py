def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v2 = None
v3 = None
v4 = None
def f_1(v5):
    global v2, v3, v4
    pass
    v6 = None
    v6, = v5
    v9 = (v6 == None)
    if v9:
        pass
        def __cl_11():
            global v3
            pass
            v3 = (v3 + 1)
        v11 = __cl_11
        v6 = v11()
    v15 = None
    *v15 = v6
    v18 = v15
    v19 = __assert(v18)
    v21 = v15[0]
    v23 = __assert(v21, 2)
    v25 = v15[1]
    v27 = __assert(v25, 1)
    v29 = v15[2]
    v31 = __assert(v29, 3)
    v51 = list(v15)
    v32 = len(v51)
    v34 = __assert(v32, 3)
    v35 = (v15 != v2)
    v36 = __assert(v35)
    v38 = __assert(v3, 0)
    v4 = (v4 + 1)
v2 = [2, 1, 3]
v3 = 0
v4 = 0
v47 = [v2]
v48 = f_1(v47)
v50 = __assert(v4, 1)
