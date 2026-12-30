def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v1 = 0
def __cl_2():
    global v1
    pass
    v1 = (v1 + 1)
v2 = __cl_2
v5 = v2()
v6 = 0
def __cl_8(v9):
    global v1, v5, v6
    pass
    v11 = (v9 == None)
    if v11:
        pass
        v9 = v5
    v14 = None
    *v14 = v9
    v18 = __assert(v1, 1)
    v6 = (v6 + 1)
v8 = __cl_8
v21 = {"method": v8}
v22 = v21.method()
v23 = v22
v25 = __assert(v6, 1)
