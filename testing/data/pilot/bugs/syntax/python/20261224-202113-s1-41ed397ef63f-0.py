def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v1 = 0
v5 = [3, 4, 5]
v6 = [v5]
for v8 in v6:
    pass
    v9 = None
    *v9 = v8
    v11 = None
    v12 = None
    v13 = None
    v11, v12, v13 = v9
    v16 = __assert(v11, 3)
    v18 = __assert(v12, 4)
    v20 = __assert(v13, 5)
    v1 = (v1 + 1)
v24 = __assert(v1, 1)
