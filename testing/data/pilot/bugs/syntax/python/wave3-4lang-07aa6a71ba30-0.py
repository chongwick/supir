def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
async def multiAwait_26(v27, v28, v29):
    pass
    v31 = v27
    v32 = (await v31)
    v33 = None
    v35 = v28
    v36 = (await v35)
    v37 = None
    v39 = v29
    v40 = (await v39)
    v41 = (v32 + v36)
    v42 = (v41 + v40)
    return v42
def assertEqualsAsync_1(v2, v3):
    pass
    v4 = None
    v5 = False
    v6 = False
    v7 = v3()
    def __cl_8(v9):
        nonlocal v4, v5
        pass
        v5 = True
        v4 = v9
    v8 = __cl_8
    def __cl_12(v13):
        nonlocal v4, v6
        pass
        v6 = True
        v4 = v13
    v12 = __cl_12
    v16 = v7
    v17 = (v5 or v6)
    v18 = (not v17)
    v19 = __assert(v18)
    v1120 = {"k": None}
    v20 = v1120
    if v6:
        pass
        raise v4
    v23 = __assert(v5)
    v24 = __assert(v4, v2)
def __cl_25():
    pass
    v726 = 0
    v429 = 0
    __first_428 = True
    while True:
        if not __first_428:
            ((v429 := v429 - 1) + 1)
        __first_428 = False
        if not ((v429 < 100)): break
        pass
        v726 += 1
        v729 = (v726 > 1000)
        if v729:
            pass
            break
        async def localAsync_433():
            nonlocal v429
            pass
            v435 = v429
            v436 = (await v435)
            return v436
        v438 = None
        def __cl_439():
            pass
            v440 = localAsync_433()
            return v440
        v439 = __cl_439
        v442 = assertEqualsAsync_1(v429, v439)
    def __cl_45():
        pass
        v49 = multiAwait_26(1, 2, 3)
        return v49
    v45 = __cl_45
    v51 = assertEqualsAsync_1(6, v45)
    def __cl_53():
        pass
        v57 = multiAwait_26(4, 5, 6)
        return v57
    v53 = __cl_53
    v59 = assertEqualsAsync_1(15, v53)
v25 = __cl_25
v60 = v25()
def __cl_61():
    pass
    v361 = 0
    v63 = 0
    __first_62 = True
    while True:
        if not __first_62:
            ((v63 := v63 - 1) + 1)
        __first_62 = False
        if not ((v63 < 100)): break
        pass
        v361 += 1
        v364 = (v361 > 1000)
        if v364:
            pass
            break
        async def localAsync_67():
            nonlocal v63
            pass
            v69 = v63
            v70 = (await v69)
            return v70
        v72 = None
        def __cl_73():
            pass
            v74 = localAsync_67()
            return v74
        v73 = __cl_73
        v76 = assertEqualsAsync_1(v63, v73)
v61 = __cl_61
v77 = v61()
def __cl_78():
    pass
    async def inner_79(v81):
        pass
        v82 = None
        v85 = (v81 * 2)
        v86 = v85
        v87 = (await v86)
        return v87
    async def outer_80(v89):
        pass
        v90 = inner_79(v89)
        v91 = (await v90)
        v92 = None
        v93 = inner_79(v91)
        v94 = (await v93)
        v95 = None
        v96 = inner_79(v94)
        v97 = (await v96)
        return v97
    def __cl_100():
        pass
        v102 = outer_80(1)
        return v102
    v100 = __cl_100
    v104 = assertEqualsAsync_1(8, v100)
    def __cl_106():
        pass
        v108 = outer_80(2)
        return v108
    v106 = __cl_106
    v110 = assertEqualsAsync_1(16, v106)
v78 = __cl_78
v111 = v78()
def __cl_112():
    pass
    async def manyAwaits_113():
        pass
        v114 = 0
        v116 = 0
        __first_115 = True
        while True:
            if not __first_115:
                ((v116 := v116 + 1) - 1)
            __first_115 = False
            if not ((v116 < 10)): break
            pass
            v121 = v116
            v122 = (await v121)
            v114 = (v114 + v122)
            v125 = (v116 >> 3)
            v127 = (v125 == 0)
            if v127:
                pass
                v129 = None
        return v114
    def __cl_132():
        pass
        v133 = manyAwaits_113()
        return v133
    v132 = __cl_132
    v135 = assertEqualsAsync_1(45, v132)
v112 = __cl_112
v136 = v112()
def __cl_137():
    pass
    async def withRejections_138():
        pass
        v139 = 0
        v141 = 0
        __first_140 = True
        while True:
            if not __first_140:
                ((v141 := v141 + 1) - 1)
            __first_140 = False
            if not ((v141 < 5)): break
            pass
            try:
                pass
                v150 = {}
                v151 = v150
                v152 = (await v151)
            except Exception as v154:
                pass
                v139 = (v139 + v141)
                v156 = None
        return v139
    def __cl_159():
        pass
        v160 = withRejections_138()
        return v160
    v159 = __cl_159
    v162 = assertEqualsAsync_1(10, v159)
v137 = __cl_137
v163 = v137()
def __cl_164():
    pass
    async def asyncA_165(v167):
        pass
        v168 = None
        v170 = v167
        v171 = (await v170)
        v172 = None
        v175 = (v171 + 1)
        v176 = v175
        v177 = (await v176)
        return v177
    async def asyncB_166(v179):
        pass
        v870 = 0
        v872 = 0
        __first_871 = True
        while True:
            if not __first_871:
                ((v872 := v872 + 1) - 1)
            __first_871 = False
            if not ((v872 < 5)): break
            pass
            v180 = None
            try:
                pass
                v880 = {}
                v881 = v880
                v882 = (await v881)
            except Exception as v884:
                pass
                v870 = (v870 + v872)
                v886 = None
        v183 = (v179 * 2)
        v184 = v183
        v185 = (await v184)
        v186 = None
        v189 = (v185 * 2)
        v190 = v189
        v191 = (await v190)
        return v191
    v194 = asyncA_165(5)
    v196 = asyncB_166(3)
    v197 = None
    v198 = None
    def __cl_199(v200):
        nonlocal v197
        pass
        v197 = v200
        return v197
    v199 = __cl_199
    v203 = v194
    def __cl_204(v205):
        nonlocal v198
        pass
        v198 = v205
        return v198
    v204 = __cl_204
    v208 = v196
    v1124 = (b"abc\x8f\x83\x83", "replace", "abc\ufffd\ufffd\ufffd")
    v209 = v1124
    v211 = __assert(v197, 6)
    v213 = __assert(v198, 12)
v164 = __cl_164
v214 = v164()
def __cl_215():
    pass
    async def noAwait_216(v217):
        pass
        v218 = None
        v220 = (v217 + 1)
        return v220
    def __cl_223():
        pass
        v225 = noAwait_216(42)
        return v225
    v223 = __cl_223
    v227 = assertEqualsAsync_1(43, v223)
v215 = __cl_215
v228 = v215()
def __cl_229():
    pass
    async def singleAwait_230(v231):
        pass
        v232 = None
        v235 = (v231 * 2)
        v236 = v235
        v237 = (await v236)
        return v237
    def __cl_240():
        pass
        v242 = singleAwait_230(42)
        return v242
    v240 = __cl_240
    v244 = assertEqualsAsync_1(84, v240)
v229 = __cl_229
v245 = v229()
def __cl_246():
    pass
    v247 = []
    v248 = []
    v250 = 0
    __first_249 = True
    while True:
        if not __first_249:
            ((v250 := v250 + 1) - 1)
        __first_249 = False
        if not ((v250 < 50)): break
        pass
        async def stress_254():
            nonlocal v250
            pass
            v256 = v250
            v257 = (await v256)
            v258 = None
            v261 = (v257 + 1)
            v262 = v261
            v263 = (await v262)
            return v263
        def __cl_266(v267):
            nonlocal v247
            pass
            v268 = v247.append(v267)
            return v268
        v266 = __cl_266
        v265 = stress_254()
        v270 = v265
        v271 = v248.append(v270)
    v1128 = ("\u203e", "strict", b"~")
    v272 = v1128
    v275 = __assert(None, 50)
    v277 = 0
    __first_276 = True
    while True:
        if not __first_276:
            ((v277 := v277 + 1) - 1)
        __first_276 = False
        if not ((v277 < 50)): break
        pass
        v283 = v247
        v284 = __assert(v283)
v246 = __cl_246
v285 = v246()
def __cl_286():
    pass
    async def __cl_287(v288):
        pass
        v289 = None
        v291 = v288
        v292 = (await v291)
        v293 = None
        v296 = (v292 + 10)
        v297 = v296
        v298 = (await v297)
        return v298
    v287 = __cl_287
    def __cl_301():
        nonlocal v287
        pass
        v303 = v287(5)
        return v303
    v301 = __cl_301
    v305 = assertEqualsAsync_1(15, v301)
v286 = __cl_286
v306 = v286()
def __cl_307():
    pass
    async def __cl_309(v310):
        pass
        v311 = None
        v313 = v310
        v314 = (await v313)
        v315 = None
        v318 = (v314 * 3)
        v319 = v318
        v320 = (await v319)
        return v320
    v309 = __cl_309
    v322 = {"method": v309}
    def __cl_324():
        nonlocal v322
        pass
        v326 = v322.method(7)
        return v326
    v324 = __cl_324
    v328 = assertEqualsAsync_1(21, v324)
v307 = __cl_307
v329 = v307()
def __cl_330():
    pass
    class MyClass_331:
        pass
        def __init__(self, v333):
            pass
            v334 = self
            v334.multiplier = v333
        def compute(self, v337):
            pass
            v338 = None
            v340 = v337
            v341 = (await v340)
            v342 = None
            v344 = self
            v345 = v344.multiplier
            v346 = (v341 * v345)
            v347 = v346
            v348 = (await v347)
            return v348
    v351 = MyClass_331(5)
    def __cl_353():
        nonlocal v351
        pass
        v355 = v351.compute(10)
        return v355
    v353 = __cl_353
    v357 = assertEqualsAsync_1(50, v353)
v330 = __cl_330
v358 = v330()
print("All async closure reuse tests passed!")
