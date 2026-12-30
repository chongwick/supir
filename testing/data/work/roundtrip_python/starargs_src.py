def s(*a,**k):
    return sum(a)+sum(k.values())
print(s(1,2,3,x=10))