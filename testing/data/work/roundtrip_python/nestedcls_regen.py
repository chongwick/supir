class A:
    x = 5
    pass
    def who(self):
        pass
        v4 = self
        v5 = v4.x
        return v5
v7 = A
class B(A):
    pass
    def who(self):
        pass
        v10 = self
        v11 = super()
        v12 = v11.who()
        v14 = (v12 + 1)
        return v14
v16 = B
v17 = v16()
v18 = v17.who()
v19 = print(v18)
