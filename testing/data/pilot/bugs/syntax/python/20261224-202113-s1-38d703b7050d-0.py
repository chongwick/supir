def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v1 = 0
v2 = 0
v3 = None
v4 = {}
def __cl_6():
    global v1
    pass
    v1 = (v1 + 1)
    v10 = {}
    raise v10
v6 = __cl_6
def __cl_13():
    global v2
    pass
    v2 = (v2 + 1)
v13 = __cl_13
v16 = {"next": v6, "return": v13}
def __cl_19():
    global v16
    pass
    return v16
v19 = __cl_19
v18 = None
v4[v18] = v19
try:
    pass
    def __cl_23():
        global v3, v4
        pass
        v25 = v4
        *v3 = v25
    v23 = __cl_23
    v27 = v23()
except Exception:
    pass
v31 = __assert(v1, 1)
v33 = __assert(v2, 0)
