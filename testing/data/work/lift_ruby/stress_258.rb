def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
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
v1 = 0
v44 = ->() do
    v45 = __copy(1)
    v45 = ("f" + 5 rescue __php_op(:+, "f", 5))
    v43 = __copy(v1)
    return 5
    return
end
v45 = ("f" + 5 rescue __php_op(:+, "f", 5))
v4 = (v44..v45)
seq_scope ||= binding
v34 = __opaque(seq_scope, "BEGIN { }")
puts(v34, 1, 4)
v51 = nil
v13 = v4.each(&v51)
puts("f")
v25 = nil
v36 = 0
puts(v36)
puts(v36)
v41 = nil
puts(v41)
v32 = (v4..."f")
puts(v32)
