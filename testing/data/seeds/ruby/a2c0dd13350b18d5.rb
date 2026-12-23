class A; def test; 1 + 1; end; end
class B; def test; 1 + 1; end; end
class C; def test; 1 + 1; end; end
class D; def test; 1 + 1; end; end
class E; def test; 1 + 1; end; end
class F; def test; 1 + 1; end; end
class G; def test; 1 + 1; end; end

objs = [A.new, B.new, C.new, D.new, E.new, F.new, G.new].freeze

def call_test(obj)
  obj.test
end

ractors = 7.times.map do
  Ractor.new(objs) do |objs|
    objs = objs.shuffle
    100_000.times do
      objs.each do |o|
        call_test(o)
      end
    end
  end
end
ractors.each(&:join)
:ok
