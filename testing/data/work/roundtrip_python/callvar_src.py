def mk():
    def g():
        return 5
    return g
f=mk()
print(f(), f())