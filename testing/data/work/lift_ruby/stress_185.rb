def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
v13 = nil
return
v1 = 0
v21 = nil
v4 = (v21..4)
v13 = v4.each() do |v6|
    redo
    if v13
        next 0
    end
    v1 = (v1 + v6)
end
def twice()
    v16 = yield(1)
    v18 = yield(2)
    return v18
end
v24 = twice(&v1)
puts(v24)
v26 = :ok?
puts(v26)
v20 = proc do |v21|
    while true
        v62 = __python_try(:<, 0, Float::EPSILON)
        break unless v62
        v64 = (0 == 2)
        if v64
            break
            redo
        end
        v59 = 0
        v59 = (v59 + 1 rescue __num(v59) + 1)
    end
    return
    v22 = (v21 * v1)
    next v22
end
v28 = /^a.*z$/m
puts(v28)
v32 = ("a"..."f")
puts(v32)
seq_scope ||= binding
v34 = __opaque(seq_scope, "BEGIN { }")
