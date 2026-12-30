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
v5 = [1, [], 3, 4]
v6 = nil
v26 = (0 == 2)
if v26
    return
end
v7 = nil
v8 = nil
v6, v7, *v8 = *v5
v42 = nil
v44 = (v42 <= 1 rescue __php_op(:<=, v42, 1))
if v44
    v45 = (-9223372036854775808)
    return
end
v7, v6 = *3
puts(v6, v7, v8)
