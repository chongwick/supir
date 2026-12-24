class Counter:
    def __init__(self, start):
        self.n = start

    def bump(self, by):
        self.n += by
        return self.n


c = Counter(3)
print(c.bump(4))
