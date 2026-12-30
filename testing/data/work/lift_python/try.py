try:
    pass
    v3 = ValueError("boom")
    raise v3
except ValueError as v6:
    pass
    v7 = v6.args
    print(v7)
finally:
    pass
    print("done")
