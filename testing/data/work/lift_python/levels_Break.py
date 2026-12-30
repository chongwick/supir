v2 = 0
__first_1 = True
while True:
    if not __first_1:
        ((v2 := v2 + 1) - 1)
    __first_1 = False
    if not ((v2 < 3)): break
    pass
    v7 = 0
    brk_1 = False
    __first_6 = True
    while True:
        if not __first_6:
            ((v7 := v7 + 1) - 1)
        __first_6 = False
        if not ((v7 < 3)): break
        pass
        v12 = (v7 == 1)
        if v12:
            pass
            v15 = (v2 == 1)
            if v15:
                pass
                brk_1 = True
                break
            break
        v19 = ("" + str(v2) + " " + str(v7))
        print(v19)
    if brk_1:
        brk_1 = False
        break
v21 = ("end " + str(v2) + " " + str(v7))
print(v21)
