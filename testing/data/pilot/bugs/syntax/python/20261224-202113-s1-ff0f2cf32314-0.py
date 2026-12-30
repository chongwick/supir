def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v1 = None
v2 = None
v3 = []
v4 = v3
v5 = None
*v5 = v4
v1, = v5
v2 = v4
v10 = __assert(v1, None)
v11 = __assert(v2, v3)
