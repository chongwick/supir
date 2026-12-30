def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
def shouldBe_18(v19, v20):
    pass
    v21 = (v19 != v20)
    if v21:
        pass
        v28 = {}
        raise v28
v2 = None
def fn_1():
    global v2
    pass
    v3 = [v2]
    for v5 in v3:
        pass
        v6 = None
        v67 = {}
        v85 = {}
        v92 = {}
        v99 = {}
        v106 = {}
        v120 = {}
        v127 = {}
        v230 = 0
        v129 = 0
        __first_128 = True
        while True:
            if not __first_128:
                (v129 := v129 + 1)
            __first_128 = False
            if not ((v129 < 1000)): break
            pass
            v230 += 1
            v233 = (v230 > 1000)
            if v233:
                pass
                break
            *v6 = v5
            v134 = (v129 % None)
            v135 = v6[v134]
            v137 = (v129 * 7)
            v139 = (v137 + 1)
            v141 = (v139 % None)
            v142 = v6[v141]
            v144 = (v129 % None)
            v145 = v6[v144]
            v146 = v67
            v148 = shouldBe_18(v146, True)
            v151 = v67
            v153 = shouldBe_18(v151, False)
            v156 = v85
            v158 = shouldBe_18(v156, True)
            v161 = v85
            v163 = shouldBe_18(v161, False)
            v168 = v92
            v170 = v168[1]
            v171 = shouldBe_18(v170, v135)
            v173 = v168[2]
            v175 = shouldBe_18(v173, "123")
            v177 = v99
            v179 = shouldBe_18(v177, True)
            v183 = v99
            v185 = shouldBe_18(v183, False)
            v188 = v106
            v190 = shouldBe_18(v188, True)
            v193 = v106
            v195 = shouldBe_18(v193, False)
            v196 = v2
            v198 = shouldBe_18(v196, False)
            v201 = v2
            v203 = shouldBe_18(v201, True)
            v208 = v120
            v210 = v208[1]
            v212 = shouldBe_18(v210, "42")
            v214 = v120
            v216 = shouldBe_18(v214, None)
            v225 = v127
            v227 = v225[1]
            v229 = shouldBe_18(v227, "42")
        return
def __cl_9():
    pass
    v10 = (yield)
    v11 = (yield)
v9 = __cl_9
v2 = v9()
v13 = fn_1()
v14 = v2
v15 = v14.done
v17 = __assert(v15, True)
