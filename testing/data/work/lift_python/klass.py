class Counter:
    n = 0
    pass
    def __init__(self, v5=1):
        pass
        v6 = self
        v6.n = v5
    def bump(self):
        pass
        v9 = self
        v9.n += 2
        v12 = v9.n
        return v12
v15 = Counter(3)
v16 = v15.bump()
print(v16)
