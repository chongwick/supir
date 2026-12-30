def mk():
    c=0
    def inc():
        nonlocal c
        c+=1
        return c
    return inc
f=mk()
print(f(),f(),f())