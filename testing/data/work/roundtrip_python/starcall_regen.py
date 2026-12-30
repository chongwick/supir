def f(v2, v3, v4):
    pass
    v6 = (v2 * 100)
    v8 = (v3 * 10)
    v9 = (v6 + v8)
    v10 = (v9 + v4)
    return v10
v12 = f
v16 = [1, 2, 3]
v18 = f(*v16)
v22 = [2, 3]
v24 = f(1, *v22)
v25 = print(v18, v24)
