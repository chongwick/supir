def h(x):
    try:
        return 10//x
    except ZeroDivisionError:
        return -1
    finally:
        print('done')
print(h(2), h(0))