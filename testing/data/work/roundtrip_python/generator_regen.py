def gen(v2):
    pass
    v3 = range(v2)
    for v5 in v3:
        pass
        v6 = (v5 * v5)
        v7 = (yield v6)
v8 = gen
v10 = gen(5)
v11 = list(v10)
v12 = print(v11)
