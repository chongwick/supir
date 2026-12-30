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
class ARange:
    pass
    def __init__(self, v30):
        pass
        v29 = self
        v32 = print("nit\x00")
        v29.cur = 0
        v29.high = v30
    def __aiter__(self):
        pass
        v37 = self
        v39 = print("aiter")
        return v37
    def __anext__(self):
        pass
        v42 = self
        v44 = print("anext")
        v47 = f(20)
        v48 = (await v47)
        v49 = print("f returned:", v48)
        v50 = v42.cur
        v51 = v42.high
        v52 = (v50 < v51)
        if v52:
            pass
            try:
                pass
            except ImportError as v85:
                pass
                v87 = print("SKIP")
                v88 = SystemExit
                raise v88
            v54 = v42.cur
            v42.cur += 1
            return v54
        else:
            pass
            v59 = StopAsyncIteration
            raise v59
v61 = ARange
async def coro():
    pass
    v64 = ARange(4)
    v65 = (await v64)
    for v67 in v65:
        pass
        v69 = print("x", v67)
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
