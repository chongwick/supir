import random
import subprocess
from pathlib import Path

import pytest

from lifting.degrade import prepare
from lifting.python import lift_program
from translation.python import translate

ROOT = Path(__file__).resolve().parents[2]
WORK = ROOT / "testing" / "data" / "work" / "roundtrip_python"

SNIPPETS = [
    ("arith", "print((3*4+2)//5, 2**10, 17%5)"),
    ("floordiv_neg", "print(-7//2, 7//-2, 10//3, (3*4+2)//5)"),
    ("floordiv_var", "x=3\nprint(10//x, 11//x)"),
    ("forsum", "s=0\nfor i in range(10):\n    s+=i\nprint(s)"),
    ("while", "n=5\nf=1\nwhile n>1:\n    f*=n\n    n-=1\nprint(f)"),
    ("defdefault", "def g(a,b=3):\n    return a+b\nprint(g(4), g(4,10))"),
    ("recurse", "def fac(n):\n    return 1 if n<=1 else n*fac(n-1)\nprint(fac(6))"),
    ("collections", "t=(1,2,3)\nd={'a':1,'b':2}\ns={1,2,2,3}\nl=[9,8,7]\n"
                    "print(len(t),len(d),len(s),sorted(l))"),
    ("listcomp", "print([x*x for x in range(6) if x%2==0])"),
    ("dictcomp", "print(sorted({k:k*2 for k in range(4)}.items()))"),
    ("fstring", "name='seq'\nx=42\nprint(f'{name}-{x:03d}')"),
    ("tryfinally", "def h(x):\n    try:\n        return 10//x\n    except ZeroDivisionError:\n"
                   "        return -1\n    finally:\n        print('done')\nprint(h(2), h(0))"),
    ("klass", "class C:\n    def __init__(self,v):\n        self.v=v\n    def dbl(self):\n"
              "        return self.v*2\nprint(C(21).dbl())"),
    ("closure", "def mk():\n    c=0\n    def inc():\n        nonlocal c\n        c+=1\n"
                "        return c\n    return inc\nf=mk()\nprint(f(),f(),f())"),
    ("globalvar", "x=0\ndef bump():\n    global x\n    x+=1\nbump()\nbump()\nprint(x)"),
    ("callvar", "def mk():\n    def g():\n        return 5\n    return g\n"
                "f=mk()\nprint(f(), f())"),
    ("generator", "def gen(n):\n    for i in range(n):\n        yield i*i\nprint(list(gen(5)))"),
    ("chained", "x=5\nprint(1<x<10, 10<x<20)"),
    ("slices", "a=list(range(10))\nprint(a[2:8:2], a[::-1][:3])"),
    ("withcm", "class M:\n    def __enter__(self):\n        print('enter'); return 7\n"
               "    def __exit__(self,*a):\n        print('exit')\nwith M() as v:\n    print(v)"),
    ("augdict", "d={}\nd['x']=1\nd['x']+=4\nprint(d['x'])"),
    ("augsubscript", "a=[0,0,0]\na[1]+=5\na[2]*=3\nprint(a)"),
    ("starargs", "def s(*a,**k):\n    return sum(a)+sum(k.values())\nprint(s(1,2,3,x=10))"),
    ("starcall", "def f(a,b,c):\n    return a*100+b*10+c\nargs=[1,2,3]\n"
                 "print(f(*args), f(1,*[2,3]))"),
    ("nestedcls", "class A:\n    x=5\n    def who(self):\n        return self.x\n"
                  "class B(A):\n    def who(self):\n        return super().who()+1\nprint(B().who())"),
    ("lambda", "f=lambda a,b:a*b+1\nprint(f(3,4))"),
    ("lambda_capture", "n=10\nadd=lambda x:x+n\nprint(add(5))"),
]


@pytest.fixture(scope="module", autouse=True)
def work():
    WORK.mkdir(parents=True, exist_ok=True)


def run(path):
    return subprocess.run(["python3", str(path)], capture_output=True, text=True,
                          timeout=20, stdin=subprocess.DEVNULL)


def store(name, suffix, text):
    path = WORK / f"{name}{suffix}.py"
    path.write_text(text, encoding="utf-8")
    return path


@pytest.mark.parametrize("name,source", SNIPPETS, ids=[n for n, _ in SNIPPETS])
def test_roundtrip_matches_cpython(name, source):
    origin = store(name, "_src", source)
    before = run(origin)
    assert before.returncode == 0, before.stderr
    program = translate(str(origin))
    prepared = prepare(program, "python", None, random.Random(0))
    regen = lift_program(prepared)
    rebuilt = store(name, "_regen", regen)
    after = run(rebuilt)
    assert after.returncode == 0, after.stderr
    assert after.stdout == before.stdout
