class C:
    pass
    def __init__(self, v4):
        pass
        v3 = self
        v3.v = v4
    def dbl(self):
        pass
        v7 = self
        v8 = v7.v
        v10 = (v8 * 2)
        return v10
v12 = C
v14 = v12(21)
v15 = v14.dbl()
v16 = print(v15)
