def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v1 = 0
v2 = 0
def __cl_3():
    global v1, v2
    pass
    v1 = (v1 + 1)
    v7 = {}
    raise v7
    v2 = (v2 + 1)
v3 = __cl_3
v11 = v3()
try:
    pass
    def __cl_13():
        global v11
        pass
        v15 = v11
        v16 = None
        *v16 = v15
        __first_14 = True
        while True:
            __first_14 = False
            pass
            return
    v13 = __cl_13
    v19 = v13()
except Exception:
    pass
v22 = v11
v24 = __assert(v1, 1)
v26 = __assert(v2, 0)
