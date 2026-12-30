class A:
    x=5
    def who(self):
        return self.x
class B(A):
    def who(self):
        return super().who()+1
print(B().who())