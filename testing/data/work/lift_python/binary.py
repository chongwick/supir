def __cmp(left, right):
    try:
        return (left > right) - (left < right)
    except Exception:
        return 0

def __ushr(left, right):
    try:
        return (int(left) & 0xffffffffffffffff) >> (int(right) & 63)
    except Exception:
        return 0

def __coalesce(left, right):
    return right if left is None else left
v1 = 12
v2 = 5
v3 = (v1 + v2)
print(v3)
v5 = (v1 - v2)
print(v5)
v7 = (v1 * v2)
print(v7)
v9 = (v1 / v2)
print(v9)
v11 = (v1 % v2)
print(v11)
v13 = (v1 ** v2)
print(v13)
v15 = (v1 + v2)
print(v15)
v17 = (v1 == v2)
print(v17)
v19 = (v1 != v2)
print(v19)
v21 = (v1 == v2)
print(v21)
v23 = (v1 != v2)
print(v23)
v25 = (v1 < v2)
print(v25)
v27 = (v1 <= v2)
print(v27)
v29 = (v1 > v2)
print(v29)
v31 = (v1 >= v2)
print(v31)
v33 = __cmp(v1, v2)
print(v33)
v35 = (v1 and v2)
print(v35)
v37 = (v1 or v2)
print(v37)
v39 = (bool(v1) != bool(v2))
print(v39)
v41 = (v1 & v2)
print(v41)
v43 = (v1 | v2)
print(v43)
v45 = (v1 ^ v2)
print(v45)
v47 = (v1 << v2)
print(v47)
v49 = (v1 >> v2)
print(v49)
v51 = __ushr(v1, v2)
print(v51)
v53 = __coalesce(v1, v2)
print(v53)
