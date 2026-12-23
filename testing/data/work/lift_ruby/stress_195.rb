def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v20 = nil
def area(w:, h: 2)
    v36 = w
    v38 = h
    v39 = __ushr(v36, v38)
    return v39
end
v1 = 0
v5 = proc do |v6|
    if v20
        next (-0.0)
        break
    end
    v22 = (v20 * v1)
    v1 = (v22 + method(:area))
end
def twice()
    v16 = yield(1)
    v18 = yield(2)
    return v18
end
v4 = (method(:twice)..4)
v21 = nil
v13 = v4.each(&v21)
v20 = proc do |v21|
    v22 = (v20 * v1)
    next v22
end
v8 = (1 == 2)
puts(v8)
class Point_45
    def initialize(*)
    end
end
v26 = :ok?
puts(v26)
v28 = /^a.*z$/m
puts(v28)
v16 = 1
v32 = (v16...v26)
puts(v32)
seq_scope ||= binding
v34 = __opaque(seq_scope, "BEGIN { }")
