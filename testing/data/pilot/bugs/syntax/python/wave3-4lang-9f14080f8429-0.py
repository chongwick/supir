def __assert(actual, *expected):
    try:
        if not expected:
            return bool(actual)
        return bool(actual == expected[0])
    except Exception:
        return False
class TestPEP479(TestCase):
    pass
    def test_stopiteration_wrapping(self):
        pass
        v3 = self
        def f():
            pass
            v5 = StopIteration
            raise v5
        v7 = f
        def g():
            pass
            v9 = f()
            v10 = (yield v9)
        v11 = g
        v12 = RuntimeError
        v14 = v3.assertRaisesRegex(v12, "generator raised StopIteration")
        v15 = v14.__enter__()
        try:
            pass
            v17 = g()
            v18 = next(v17)
        finally:
            pass
            v23 = v14.__exit__(None, None, None)
    def test_stopiteration_wrapping_context(self):
        pass
        v25 = self
        def f_26():
            pass
            v27 = StopIteration
            raise v27
        v29 = f_26
        def g_30():
            pass
            v31 = f_26()
            v32 = (yield v31)
        v33 = g_30
        try:
            pass
            v35 = g_30()
            v36 = next(v35)
            v38 = v25.fail("__cause__, __context__, or __suppress_context__ were not properly set")
        except RuntimeError as v40:
            pass
            v58 = 0
            v62 = None
            *v62 = v40
            v64 = None
            v64 = v62["length"]
            v67 = __assert(v64, 3)
            v58 = (v58 >= 1)
v51 = TestPEP479
v52 = __name__
v54 = (v52 == "__main__")
if v54:
    pass
    v56 = unittest
    v57 = v56.main()
