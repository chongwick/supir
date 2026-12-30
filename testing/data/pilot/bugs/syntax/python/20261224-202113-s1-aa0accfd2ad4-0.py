def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v3 = None
v4 = None
v5 = None
def g_1():
    global v3, v4
    pass
    v3 = (v3 + 1)
    v8 = (yield)
    v4 = (v4 + 1)
def f_2(v11):
    global v3, v4, v5
    pass
    v12 = None
    *v12 = v11
    v14 = None
    v14, = v12
    v17 = __assert(v3, 1)
    v19 = __assert(v4, 1)
    v5 = (v5 + 1)
v3 = 0
v4 = 0
v5 = 0
v25 = g_1()
v26 = f_2(v25)
v28 = __assert(v5, 1)
