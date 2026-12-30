def fac(v2):
    pass
    v5 = None
    v4 = (v2 <= 1)
    if v4:
        pass
        v5 = 1
    else:
        pass
        v10 = (v2 - 1)
        v11 = fac(v10)
        v5 = (v2 * v11)
    return v5
v14 = fac
v16 = fac(6)
v17 = print(v16)
