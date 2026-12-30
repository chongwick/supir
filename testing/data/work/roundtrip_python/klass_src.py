class C:
    def __init__(self,v):
        self.v=v
    def dbl(self):
        return self.v*2
print(C(21).dbl())