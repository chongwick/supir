v1 = sys
v2 = v1.implementation
v3 = v2.name
v5 = (v3 == "micropython")
if v5:
    pass
    def __cl_7(v8):
        pass
        return v8
    v7 = __cl_7
else:
    pass
    v11 = types
    v7 = v11.coroutine
def f(v14):
    pass
    v16 = print("f start:", v14)
    v18 = (v14 + 1)
    v19 = (yield v18)
    v21 = (v14 + 2)
    v22 = (yield v21)
    v24 = (v14 + 3)
    return v24
v26 = v7(f)
class AContext:
    pass
    def __aenter__(self):
        pass
        v29 = self
        v31 = print("enter")
        v34 = f(10)
        v35 = (await v34)
        v36 = print("f returned:", v35)
    def __aexit__(self, v39, v40, v41):
        pass
        v38 = self
        v43 = print("exit", v39, v40)
        v46 = f(20)
        v47 = (await v46)
        v48 = print("f returned:", v47)
v49 = AContext
async def coro():
    pass
    v51 = AContext()
    v52 = v51.__aenter__()
    v53 = (await v52)
    try:
        pass
        v56 = print("body start")
        v59 = f(30)
        v60 = (await v59)
        v61 = print("body f returned:", v60)
        v63 = print("body end")
    finally:
        pass
        v68 = v51.__aexit__(None, None, None)
        v69 = (await v68)
v70 = coro
v71 = coro()
try:
    pass
    while True:
        pass
        v77 = v71.send(None)
        v78 = print("coro yielded:", v77)
except StopIteration as v80:
    pass
    v82 = print("finished")
