def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v2 = None
async def f_1(v3):
    global v2
    pass
    v5 = (v3 == None)
    if v5:
        pass
        v3 = v2
    v8 = None
    *v8 = v3
v10 = 0
v11 = 0
def __cl_12():
    global v10, v11
    pass
    v10 = (v10 + 1)
    v16 = {}
    raise v16
    v11 = (v11 + 1)
v12 = __cl_12
v2 = v12()
try:
    pass
    def __cl_22():
        pass
        v23 = f_1()
    v22 = __cl_22
    v24 = v22()
except Exception:
    pass
v27 = v2
v29 = __assert(v10, 1)
v31 = __assert(v11, 0)
