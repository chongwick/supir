def test1():
    pass
    def method():
        pass
    v3 = method
    class A:
        pass
        def method(self):
            pass
    v6 = A
    v8 = hasattr(v6, "method")
    v9 = print(v8)
    v10 = v6()
    v12 = hasattr(v10, "method")
    v13 = print(v12)
v14 = test1
v15 = test1()
def test2():
    pass
    def method_17():
        pass
        return "outer"
    v20 = method_17
    class A:
        nonlocal method

        def method():
            return "inner"
    v22 = A
    v24 = hasattr(v22, "method")
    v25 = print(v24)
    v26 = A()
    v28 = hasattr(v26, "method")
    v29 = print(v28)
    v30 = method_17()
    return v30
v32 = test2
v33 = test2()
v34 = print(v33)
def test3(v36):
    pass
    class A_37:
        local = None
        pass
    v38 = A_37
    v36 = (v36 + 1)
    v41 = v38.local
    v42 = (v36, v41)
    return v42
v44 = test3
v46 = test3(42)
v47 = print(v46)
def test4(v49):
    pass
    class A_51:
        local = None
        global_ = "global2"
        pass
    v52 = A_51
    v49 = (v49 + 1)
    v55 = v52.local
    v56 = v52.global_
    v57 = (v49, v55, v56)
    return v57
v59 = test4
v60 = "global"
v62 = test4(42)
v63 = print(v62, v60)
def test5(v65):
    pass
    def closure():
        pass
        v67 = x
        return v67
    v69 = closure
    class A_70:
        pass
        def method(self):
            pass
            v72 = x
            v73 = closure()
            v74 = (v72, v73)
            return v74
    v76 = A_70
    def __cl_77():
        nonlocal v65
        pass
        v79 = (v65 + 1)
        return v79
    v69 = __cl_77
    return v76
v82 = test5
v84 = test5(42)
v85 = v84.method()
v86 = print(v85)
