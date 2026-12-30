def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
v2 = [1]
v3 = None
*v3 = v2
v6 = v3
v7 = __assert(v6)
v9 = [1]
v10 = __assert(v3, v9)
