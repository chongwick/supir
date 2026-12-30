def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v1 = {}
v2 = None
v6 = [4, 3, 2]
v7 = v6
v8 = None
*v8 = v7
v1["y"] = v8
v2 = v7
v12 = v1["y"]
v32 = list(v12)
v13 = len(v32)
v15 = __assert(v13, 3)
v16 = v1["y"]
v18 = v16[0]
v20 = __assert(v18, 4)
v21 = v1["y"]
v23 = v21[1]
v25 = __assert(v23, 3)
v26 = v1["y"]
v28 = v26[2]
v30 = __assert(v28, 2)
v31 = __assert(v2, v6)
