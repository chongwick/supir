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
v8 = v5
v9 = None
*v9 = v8
__first_7 = True
while True:
    __first_7 = False
    if not ((v6 < 1)): break
    pass
    v15 = __assert(v1, 1)
    v6 = (v6 + 1)
v19 = __assert(v6, 1)
