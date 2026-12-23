def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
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
v12 = 2
v7 = 9223372036854775807
v10 = 0
v12, v7 = *0
v5 = [1, 2, 3, v10]
v6 = nil
v8 = nil
v20 = (v10 < 2 rescue __php_op(:<, v10, 2))
puts(v12, v20)
v24 = nil
v13 = 0
v9 = v20
v24, v13, *v8 = *v20
if __php_true(v9)
    v12 = 2
    v17 = "only here"
else
    v12 = 4
    return
    v12 = 3
    return
end
puts(v12, v7, v13)
return
