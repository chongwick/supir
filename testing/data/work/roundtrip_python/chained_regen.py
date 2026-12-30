v1 = 5
v3 = v1
v4 = (1 < v3)
v5 = v4
if v5:
    pass
    v5 = (v3 < 10)
v10 = v1
v11 = (10 < v10)
v12 = v11
if v12:
    pass
    v12 = (v10 < 20)
v16 = print(v5, v12)
