def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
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
v1 = "b"
puts(Float::EPSILON)
while true
    v15 = 0
    puts(v15, Float::EPSILON)
    v23 = nil
    v21 = v23
    case Float::EPSILON
        when v21
            puts("a")
    end
    redo
    redo
    v16 = 0
    v16 += 1
    v22 = v16
    break unless __js_true(v22)
    puts("none")
    v15 = (v15 + v1 rescue __php_op(:+, v15, v1))
end
