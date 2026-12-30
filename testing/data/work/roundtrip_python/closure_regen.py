def mk():
    pass
    v2 = 0
    def inc():
        nonlocal v2
        pass
        v2 = (v2 + 1)
        return v2
    v7 = inc
    return v7
v9 = mk
v10 = mk()
v11 = v10()
v12 = v10()
v13 = v10()
v14 = print(v11, v12, v13)
