v1 = 0
def bump():
    global v1
    pass
    v1 = (v1 + 1)
v5 = bump
v6 = bump()
v7 = bump()
v8 = print(v1)
