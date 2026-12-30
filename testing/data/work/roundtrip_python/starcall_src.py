def f(a,b,c):
    return a*100+b*10+c
args=[1,2,3]
print(f(*args), f(1,*[2,3]))