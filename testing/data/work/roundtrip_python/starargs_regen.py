def s(*v2, **v3):
    pass
    v4 = sum(v2)
    v5 = v3.values()
    v6 = sum(v5)
    v7 = (v4 + v6)
    return v7
v9 = s
v14 = s(1, 2, 3, x=10)
v15 = print(v14)
