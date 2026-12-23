def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v1 = 0
v4 = (1..4)
v13 = v4.each() do |v6|
    v8 = (v6 == 2)
    if v8
        next 0
    end
    v1 = (v1 + v6)
end
def twice()
    v16 = yield(1)
    v18 = yield(2)
    return v18
end
v24 = twice() do |v21|
    v22 = (v21 * v1)
    next v22
end
puts(v24)
v26 = :ok?
puts(v26)
v28 = /^a.*z$/m
puts(v28)
v32 = ("a"..."f")
puts(v32)
seq_scope ||= binding
v34 = __opaque(seq_scope, "BEGIN { }")
