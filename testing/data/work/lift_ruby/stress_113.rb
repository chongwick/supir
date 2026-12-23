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
def fact_8(v10 = 5, *)
    v13 = nil
    v1 = 5
    puts(v1)
    v28 = nil
    return v28
    while true
        v1 = (v1 ** 1)
        redo
        v6 = (1 > v1)
        break unless v6
    end
end
v29 = "now a string"
v19 = fact_8(v29)
puts(v29, v19)
v34 = nil
v23 = fact_8(v34)
if __php_true(v23)
    return
    v13 = 1
    v13 = (v29 % v19 rescue __php_op(:%, v29, v19))
end
v1 = 5
puts(4)
