class M:
    def __enter__(self):
        print('enter'); return 7
    def __exit__(self,*a):
        print('exit')
with M() as v:
    print(v)